import { Compound } from '../types';
import { addDays, daysBetween, getTodayString, isTodayScheduled } from '../utils/dateHelpers';

export interface CycleStatus {
  isActive: boolean;
  currentDay: number;
  totalDays: number;
  daysRemaining: number;
  nextCycleStart?: string;
  progress: number; // 0-100
}

/**
 * Calculate current cycle status for a compound
 */
export const getCycleStatus = (compound: Compound): CycleStatus => {
  if (compound.cycleType === 'continuous') {
    return {
      isActive: true,
      currentDay: 0,
      totalDays: 0,
      daysRemaining: 0,
      progress: 100,
    };
  }

  const { cycleDays = 0, offDays = 0, currentCycleStart } = compound;
  
  if (!currentCycleStart) {
    // Cycle not started yet
    return {
      isActive: false,
      currentDay: 0,
      totalDays: cycleDays,
      daysRemaining: cycleDays,
      progress: 0,
    };
  }

  const today = getTodayString();
  const daysSinceStart = daysBetween(currentCycleStart, today);
  
  // Check if we're in active cycle or off period
  if (daysSinceStart < cycleDays) {
    // Active cycle
    const currentDay = daysSinceStart + 1;
    const daysRemaining = cycleDays - daysSinceStart;
    const progress = (currentDay / cycleDays) * 100;
    
    return {
      isActive: true,
      currentDay,
      totalDays: cycleDays,
      daysRemaining,
      progress,
    };
  } else if (daysSinceStart < cycleDays + offDays) {
    // Off period
    const nextCycleStart = addDays(currentCycleStart, cycleDays + offDays);
    const daysUntilNext = daysBetween(today, nextCycleStart);
    
    return {
      isActive: false,
      currentDay: 0,
      totalDays: cycleDays,
      daysRemaining: daysUntilNext,
      nextCycleStart,
      progress: 0,
    };
  } else {
    // Cycle should have auto-restarted
    const cycleLength = cycleDays + offDays;
    const cyclesCompleted = Math.floor(daysSinceStart / cycleLength);
    const newCycleStart = addDays(currentCycleStart, cyclesCompleted * cycleLength);
    const daysSinceNewStart = daysBetween(newCycleStart, today);
    
    if (daysSinceNewStart < cycleDays) {
      const currentDay = daysSinceNewStart + 1;
      const daysRemaining = cycleDays - daysSinceNewStart;
      const progress = (currentDay / cycleDays) * 100;
      
      return {
        isActive: true,
        currentDay,
        totalDays: cycleDays,
        daysRemaining,
        progress,
      };
    }
    
    return {
      isActive: false,
      currentDay: 0,
      totalDays: cycleDays,
      daysRemaining: 0,
      progress: 0,
    };
  }
};

/**
 * Check if a dose is scheduled for today
 */
export const isDoseScheduledToday = (compound: Compound): boolean => {
  // Check cycle status first
  const cycleStatus = getCycleStatus(compound);
  if (!cycleStatus.isActive) {
    return false;
  }

  // Check frequency
  if (compound.frequency === 'daily') {
    return true;
  }

  if (compound.frequency === 'custom' && compound.days) {
    return isTodayScheduled(compound.days);
  }

  if (compound.frequency === 'weekly' && compound.days) {
    return isTodayScheduled(compound.days);
  }

  return false;
};

/**
 * Get next scheduled dose date for a compound
 */
export const getNextDoseDate = (compound: Compound): string | null => {
  const cycleStatus = getCycleStatus(compound);
  
  if (!cycleStatus.isActive && cycleStatus.nextCycleStart) {
    return cycleStatus.nextCycleStart;
  }

  if (isDoseScheduledToday(compound)) {
    return getTodayString();
  }

  // For custom schedules, find next scheduled day
  if (compound.frequency === 'custom' && compound.days) {
    const today = new Date();
    const todayDay = today.getDay(); // 0-6 (Sun-Sat)
    const dayMap: Record<string, number> = {
      Sun: 0,
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
    };
    
    const scheduledDayNumbers = compound.days.map(day => dayMap[day]).sort((a, b) => a - b);
    
    // Find next scheduled day
    let daysUntilNext = 7; // Default to a week
    for (const scheduledDay of scheduledDayNumbers) {
      if (scheduledDay > todayDay) {
        daysUntilNext = scheduledDay - todayDay;
        break;
      }
    }
    
    // If no day found this week, use first day next week
    if (daysUntilNext === 7) {
      daysUntilNext = 7 - todayDay + scheduledDayNumbers[0];
    }
    
    return addDays(today.toISOString(), daysUntilNext);
  }

  // Daily - return tomorrow
  if (compound.frequency === 'daily') {
    return addDays(new Date().toISOString(), 1);
  }

  return null;
};

/**
 * Check if cycle is ending soon (within 3 days)
 */
export const isCycleEndingSoon = (compound: Compound): boolean => {
  const cycleStatus = getCycleStatus(compound);
  return cycleStatus.isActive && cycleStatus.daysRemaining <= 3;
};

/**
 * Start a new cycle for a compound
 */
export const startNewCycle = (compound: Compound): Compound => {
  return {
    ...compound,
    currentCycleStart: new Date().toISOString(),
  };
};

/**
 * Get cycle summary text
 */
export const getCycleSummaryText = (compound: Compound): string => {
  const status = getCycleStatus(compound);
  
  if (compound.cycleType === 'continuous') {
    return 'Continuous protocol';
  }

  if (status.isActive) {
    return `Day ${status.currentDay} of ${status.totalDays} (${status.daysRemaining} days remaining)`;
  }

  if (status.nextCycleStart) {
    return `Next cycle starts in ${status.daysRemaining} days`;
  }

  return 'Cycle not started';
};
