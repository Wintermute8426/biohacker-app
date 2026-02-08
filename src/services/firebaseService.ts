import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import { Protocol, DoseLog, UserProfile, ProgressData } from '../types';

/**
 * Firebase Authentication Service
 */
export const authService = {
  /**
   * Sign up with email and password
   */
  signUp: async (email: string, password: string): Promise<any> => {
    try {
      const userCredential = await auth().createUserWithEmailAndPassword(email, password);
      return userCredential.user;
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  /**
   * Sign in with email and password
   */
  signIn: async (email: string, password: string): Promise<any> => {
    try {
      const userCredential = await auth().signInWithEmailAndPassword(email, password);
      return userCredential.user;
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  /**
   * Sign out
   */
  signOut: async (): Promise<void> => {
    try {
      await auth().signOut();
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  /**
   * Get current user
   */
  getCurrentUser: () => {
    return auth().currentUser;
  },

  /**
   * Send password reset email
   */
  resetPassword: async (email: string): Promise<void> => {
    try {
      await auth().sendPasswordResetEmail(email);
    } catch (error: any) {
      throw new Error(error.message);
    }
  },
};

/**
 * Firebase Firestore Service
 */
export const firestoreService = {
  /**
   * Create or update user profile
   */
  saveUserProfile: async (userId: string, profile: Partial<UserProfile>): Promise<void> => {
    try {
      await firestore()
        .collection('users')
        .doc(userId)
        .set(profile, { merge: true });
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  /**
   * Get user profile
   */
  getUserProfile: async (userId: string): Promise<UserProfile | null> => {
    try {
      const doc = await firestore()
        .collection('users')
        .doc(userId)
        .get();
      
      if (doc.exists) {
        return doc.data() as UserProfile;
      }
      return null;
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  /**
   * Save protocol
   */
  saveProtocol: async (userId: string, protocol: Protocol): Promise<void> => {
    try {
      await firestore()
        .collection('users')
        .doc(userId)
        .collection('protocols')
        .doc(protocol.id)
        .set(protocol);
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  /**
   * Get all protocols for user
   */
  getProtocols: async (userId: string): Promise<Protocol[]> => {
    try {
      const snapshot = await firestore()
        .collection('users')
        .doc(userId)
        .collection('protocols')
        .orderBy('createdAt', 'desc')
        .get();
      
      return snapshot.docs.map(doc => doc.data() as Protocol);
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  /**
   * Delete protocol
   */
  deleteProtocol: async (userId: string, protocolId: string): Promise<void> => {
    try {
      await firestore()
        .collection('users')
        .doc(userId)
        .collection('protocols')
        .doc(protocolId)
        .delete();
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  /**
   * Save dose log
   */
  saveDoseLog: async (userId: string, doseLog: DoseLog): Promise<void> => {
    try {
      await firestore()
        .collection('users')
        .doc(userId)
        .collection('doseLogs')
        .doc(doseLog.id)
        .set(doseLog);
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  /**
   * Get dose logs for date range
   */
  getDoseLogs: async (
    userId: string,
    startDate: string,
    endDate: string
  ): Promise<DoseLog[]> => {
    try {
      const snapshot = await firestore()
        .collection('users')
        .doc(userId)
        .collection('doseLogs')
        .where('scheduledTime', '>=', startDate)
        .where('scheduledTime', '<=', endDate)
        .orderBy('scheduledTime', 'desc')
        .get();
      
      return snapshot.docs.map(doc => doc.data() as DoseLog);
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  /**
   * Save progress data
   */
  saveProgressData: async (userId: string, progressData: ProgressData): Promise<void> => {
    try {
      await firestore()
        .collection('users')
        .doc(userId)
        .collection('progress')
        .doc(progressData.date)
        .set(progressData);
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  /**
   * Get progress data for date range
   */
  getProgressData: async (
    userId: string,
    startDate: string,
    endDate: string
  ): Promise<ProgressData[]> => {
    try {
      const snapshot = await firestore()
        .collection('users')
        .doc(userId)
        .collection('progress')
        .where('date', '>=', startDate)
        .where('date', '<=', endDate)
        .orderBy('date', 'asc')
        .get();
      
      return snapshot.docs.map(doc => doc.data() as ProgressData);
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  /**
   * Listen to protocol changes (real-time)
   */
  subscribeToProtocols: (
    userId: string,
    callback: (protocols: Protocol[]) => void
  ): (() => void) => {
    const unsubscribe = firestore()
      .collection('users')
      .doc(userId)
      .collection('protocols')
      .orderBy('createdAt', 'desc')
      .onSnapshot((snapshot) => {
        const protocols = snapshot.docs.map(doc => doc.data() as Protocol);
        callback(protocols);
      });
    
    return unsubscribe;
  },
};

/**
 * Export data to JSON
 */
export const exportUserData = async (userId: string): Promise<string> => {
  try {
    const profile = await firestoreService.getUserProfile(userId);
    const protocols = await firestoreService.getProtocols(userId);
    
    // Get last 90 days of data
    const endDate = new Date().toISOString();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 90);
    
    const doseLogs = await firestoreService.getDoseLogs(
      userId,
      startDate.toISOString(),
      endDate
    );
    
    const progressData = await firestoreService.getProgressData(
      userId,
      startDate.toISOString().split('T')[0],
      endDate.split('T')[0]
    );
    
    const exportData = {
      profile,
      protocols,
      doseLogs,
      progressData,
      exportDate: new Date().toISOString(),
    };
    
    return JSON.stringify(exportData, null, 2);
  } catch (error: any) {
    throw new Error(`Export failed: ${error.message}`);
  }
};
