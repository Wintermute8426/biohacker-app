/**
 * Peptide Reconstitution Calculator
 * Helps calculate exact dosing volumes based on peptide amount and vial size
 */

export interface ReconstitutionResult {
  volumeMl: string;
  volumeUnits: number; // For insulin syringe (100 units = 1ml)
  concentration: number; // mg/ml or mcg/ml
  concentrationUnit: string;
}

/**
 * Calculate dose volume for reconstituted peptide
 * @param peptideAmount - Amount of peptide in vial (in mg or mcg)
 * @param vialSize - Amount of bacteriostatic water added (in ml)
 * @param desiredDose - Desired dose (in same unit as peptideAmount)
 * @param unit - Unit of measurement ('mg' or 'mcg')
 * @returns Calculated volume and concentration
 */
export const calculateDose = (
  peptideAmount: number,
  vialSize: number,
  desiredDose: number,
  unit: 'mg' | 'mcg'
): ReconstitutionResult => {
  // Calculate concentration (amount per ml)
  const concentration = peptideAmount / vialSize;
  
  // Calculate dose volume in ml
  const doseInMl = desiredDose / concentration;
  
  // Convert to insulin syringe units (100 units = 1ml)
  const units = Math.round(doseInMl * 100);
  
  return {
    volumeMl: doseInMl.toFixed(3),
    volumeUnits: units,
    concentration: parseFloat(concentration.toFixed(2)),
    concentrationUnit: `${unit}/ml`,
  };
};

/**
 * Calculate how many doses are in a vial
 * @param peptideAmount - Amount of peptide in vial
 * @param desiredDose - Dose per injection
 * @returns Number of doses available
 */
export const calculateDosesPerVial = (
  peptideAmount: number,
  desiredDose: number
): number => {
  return Math.floor(peptideAmount / desiredDose);
};

/**
 * Calculate when to reorder based on dosing schedule
 * @param dosesRemaining - Doses left in current vial
 * @param dosesPerWeek - Number of doses per week
 * @param leadTimeDays - Days needed to receive new order
 * @returns Days until reorder needed
 */
export const calculateReorderDate = (
  dosesRemaining: number,
  dosesPerWeek: number,
  leadTimeDays: number = 7
): number => {
  const daysOfSupply = (dosesRemaining / dosesPerWeek) * 7;
  const reorderInDays = Math.max(0, daysOfSupply - leadTimeDays);
  return Math.floor(reorderInDays);
};

/**
 * Calculate cost per dose
 * @param vialCost - Cost of vial
 * @param dosesPerVial - Number of doses in vial
 * @returns Cost per dose
 */
export const calculateCostPerDose = (
  vialCost: number,
  dosesPerVial: number
): string => {
  const costPerDose = vialCost / dosesPerVial;
  return costPerDose.toFixed(2);
};

/**
 * Example calculations for common peptides
 */
export const exampleCalculations = {
  bpc157: {
    peptideAmount: 5, // 5mg
    vialSize: 2, // 2ml bac water
    desiredDose: 250, // 250mcg
    // Result: 0.1ml or 10 units on insulin syringe
  },
  tb500: {
    peptideAmount: 5, // 5mg
    vialSize: 2, // 2ml bac water
    desiredDose: 2.5, // 2.5mg
    // Result: 1ml or 100 units (full syringe)
  },
  ghkCu: {
    peptideAmount: 50, // 50mg
    vialSize: 5, // 5ml bac water
    desiredDose: 1.5, // 1.5mg
    // Result: 0.15ml or 15 units
  },
};
