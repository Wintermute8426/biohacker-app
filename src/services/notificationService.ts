import PushNotification from 'react-native-push-notification';
import { Platform } from 'react-native';
import { Compound, ScheduledDose } from '../types';
import { combineDateAndTime, getTodayString } from '../utils/dateHelpers';

/**
 * Initialize push notification service
 */
export const initializeNotifications = (): void => {
  PushNotification.configure({
    onRegister: function (token) {
      console.log('Notification token:', token);
    },

    onNotification: function (notification) {
      console.log('Notification received:', notification);
      // Handle notification click
      if (notification.userInteraction) {
        // User tapped the notification
        handleNotificationClick(notification);
      }
    },

    permissions: {
      alert: true,
      badge: true,
      sound: true,
    },

    popInitialNotification: true,
    requestPermissions: Platform.OS === 'ios',
  });

  // Create notification channel for Android
  if (Platform.OS === 'android') {
    PushNotification.createChannel(
      {
        channelId: 'biohacker-doses',
        channelName: 'Dose Reminders',
        channelDescription: 'Reminders for scheduled peptide doses',
        playSound: true,
        soundName: 'default',
        importance: 4,
        vibrate: true,
      },
      (created) => console.log(`Channel created: ${created}`)
    );
  }
};

/**
 * Request notification permissions
 */
export const requestNotificationPermissions = async (): Promise<boolean> => {
  return new Promise((resolve) => {
    PushNotification.checkPermissions((permissions) => {
      if (permissions.alert) {
        resolve(true);
      } else {
        PushNotification.requestPermissions().then(() => {
          resolve(true);
        });
      }
    });
  });
};

/**
 * Schedule notification for a dose
 */
export const scheduleDoseNotification = (
  dose: ScheduledDose,
  reminderMinutes: number = 15
): void => {
  const scheduledTime = new Date(dose.scheduledTime);
  const notificationTime = new Date(scheduledTime.getTime() - reminderMinutes * 60 * 1000);

  // Don't schedule if time has passed
  if (notificationTime <= new Date()) {
    return;
  }

  PushNotification.localNotificationSchedule({
    id: dose.id,
    channelId: 'biohacker-doses',
    title: `💉 ${dose.compoundName} Dose Reminder`,
    message: `${dose.dose} ${dose.unit} dose scheduled in ${reminderMinutes} minutes`,
    date: notificationTime,
    allowWhileIdle: true,
    playSound: true,
    soundName: 'default',
    userInfo: {
      doseId: dose.id,
      compoundId: dose.compoundId,
      scheduledTime: dose.scheduledTime,
    },
  });
};

/**
 * Schedule notifications for all doses in a day
 */
export const scheduleDailyNotifications = (
  doses: ScheduledDose[],
  reminderMinutes: number = 15
): void => {
  doses.forEach((dose) => {
    if (!dose.completed) {
      scheduleDoseNotification(dose, reminderMinutes);
    }
  });
};

/**
 * Cancel notification for a specific dose
 */
export const cancelDoseNotification = (doseId: string): void => {
  PushNotification.cancelLocalNotification(doseId);
};

/**
 * Cancel all notifications
 */
export const cancelAllNotifications = (): void => {
  PushNotification.cancelAllLocalNotifications();
};

/**
 * Schedule cycle ending notification
 */
export const scheduleCycleEndingNotification = (
  compoundName: string,
  daysRemaining: number
): void => {
  const notificationTime = new Date();
  notificationTime.setHours(20, 0, 0, 0); // 8 PM today

  PushNotification.localNotificationSchedule({
    channelId: 'biohacker-doses',
    title: `⚠️ ${compoundName} Cycle Ending Soon`,
    message: `Only ${daysRemaining} days remaining in current cycle`,
    date: notificationTime,
    allowWhileIdle: true,
    playSound: true,
    soundName: 'default',
  });
};

/**
 * Schedule reorder reminder notification
 */
export const scheduleReorderNotification = (
  compoundName: string,
  daysUntilReorder: number
): void => {
  const notificationTime = new Date();
  notificationTime.setDate(notificationTime.getDate() + daysUntilReorder);
  notificationTime.setHours(10, 0, 0, 0); // 10 AM

  PushNotification.localNotificationSchedule({
    channelId: 'biohacker-doses',
    title: `📦 Time to Reorder ${compoundName}`,
    message: `Your supply is running low. Order now to avoid gaps in your protocol.`,
    date: notificationTime,
    allowWhileIdle: true,
    playSound: true,
    soundName: 'default',
  });
};

/**
 * Send immediate notification
 */
export const sendImmediateNotification = (
  title: string,
  message: string
): void => {
  PushNotification.localNotification({
    channelId: 'biohacker-doses',
    title,
    message,
    playSound: true,
    soundName: 'default',
  });
};

/**
 * Handle notification click
 */
const handleNotificationClick = (notification: any): void => {
  const { doseId, compoundId, scheduledTime } = notification.userInfo || {};
  
  if (doseId) {
    // Navigate to dose logging screen
    // This will be implemented with navigation service
    console.log('Navigate to log dose:', { doseId, compoundId, scheduledTime });
  }
};

/**
 * Get scheduled notifications (for debugging)
 */
export const getScheduledNotifications = (): Promise<any[]> => {
  return new Promise((resolve) => {
    PushNotification.getScheduledLocalNotifications((notifications) => {
      resolve(notifications);
    });
  });
};
