import { DayOfWeek } from '../types';

/**
 * Format ISO timestamp to readable date string
 */
export const formatDate = (isoString: string): string => {
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

/**
 * Format ISO timestamp to readable time string
 */
export const formatTime = (isoString: string): string => {
  const date = new Date(isoString);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

/**
 * Format ISO timestamp to date and time
 */
export const formatDateTime = (isoString: string): string => {
  return `${formatDate(isoString)} at ${formatTime(isoString)}`;
};

/**
 * Get today's date in YYYY-MM-DD format
 */
export const getTodayString = (): string => {
  const today = new Date();
  return today.toISOString().split('T')[0];
};

/**
 * Get current time in HH:MM format
 */
export const getCurrentTimeString = (): string => {
  const now = new Date();
  const hours = now.getHours().toString().padStart(2, '0');
  const minutes = now.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
};

/**
 * Calculate days between two dates
 */
export const daysBetween = (date1: string, date2: string): number => {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  const diffTime = Math.abs(d2.getTime() - d1.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

/**
 * Add days to a date
 */
export const addDays = (isoString: string, days: number): string => {
  const date = new Date(isoString);
  date.setDate(date.getDate() + days);
  return date.toISOString();
};

/**
 * Check if date is today
 */
export const isToday = (isoString: string): boolean => {
  const date = new Date(isoString);
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};

/**
 * Check if date is in the past
 */
export const isPast = (isoString: string): boolean => {
  return new Date(isoString) < new Date();
};

/**
 * Get day of week from date
 */
export const getDayOfWeek = (isoString: string): DayOfWeek => {
  const date = new Date(isoString);
  const days: DayOfWeek[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return days[date.getDay()];
};

/**
 * Check if today matches a day in the schedule
 */
export const isTodayScheduled = (scheduledDays: DayOfWeek[]): boolean => {
  const today = getDayOfWeek(new Date().toISOString());
  return scheduledDays.includes(today);
};

/**
 * Combine date and time strings into ISO timestamp
 */
export const combineDateAndTime = (dateString: string, timeString: string): string => {
  const [hours, minutes] = timeString.split(':');
  const date = new Date(dateString);
  date.setHours(parseInt(hours, 10));
  date.setMinutes(parseInt(minutes, 10));
  date.setSeconds(0);
  date.setMilliseconds(0);
  return date.toISOString();
};

/**
 * Get time until a scheduled dose (in minutes)
 */
export const getMinutesUntil = (isoString: string): number => {
  const now = new Date();
  const scheduled = new Date(isoString);
  const diffMs = scheduled.getTime() - now.getTime();
  return Math.floor(diffMs / (1000 * 60));
};

/**
 * Format countdown timer (e.g., "2h 15m", "45m", "Now")
 */
export const formatCountdown = (isoString: string): string => {
  const minutes = getMinutesUntil(isoString);
  
  if (minutes < 0) {
    return 'Overdue';
  }
  
  if (minutes === 0) {
    return 'Now';
  }
  
  if (minutes < 60) {
    return `${minutes}m`;
  }
  
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  
  if (hours < 24) {
    return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
  }
  
  const days = Math.floor(hours / 24);
  return `${days}d`;
};

/**
 * Get relative date string (Today, Tomorrow, Yesterday, or date)
 */
export const getRelativeDateString = (isoString: string): string => {
  const date = new Date(isoString);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  if (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  ) {
    return 'Today';
  }
  
  if (
    date.getDate() === yesterday.getDate() &&
    date.getMonth() === yesterday.getMonth() &&
    date.getFullYear() === yesterday.getFullYear()
  ) {
    return 'Yesterday';
  }
  
  if (
    date.getDate() === tomorrow.getDate() &&
    date.getMonth() === tomorrow.getMonth() &&
    date.getFullYear() === tomorrow.getFullYear()
  ) {
    return 'Tomorrow';
  }
  
  return formatDate(isoString);
};
