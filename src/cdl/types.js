/**
 * CIRCULARTRACE COMMON DATA LAYER (CDL) - Types & Constants
 * Method Specifications: CT-CCI-Lite-1.0 & CT-SDI-Lite-1.0
 * Prepared for Prof. Dr. Novizar Nazir (4 October 2026)
 */

export const SystemBoundaryStage = {
  FARMER: 'FARMER',
  FARMER_GROUP: 'FARMER_GROUP',
  PROCESSOR: 'PROCESSOR',
  WAREHOUSE: 'WAREHOUSE',
  WAREHOUSE_EXPORTER: 'WAREHOUSE_EXPORTER', // Alias backward compatibility
  ROASTERY: 'ROASTERY',
  COFFEE_SHOP: 'COFFEE_SHOP',
  BUYER: 'BUYER'
};

export const DataQualitySourceType = {
  MEASURED: 'MEASURED',
  ESTIMATED: 'ESTIMATED',
  SECONDARY: 'SECONDARY'
};

export const PathwayCategory = {
  // Generic Legacy Categories (Backward Compatibility)
  MATERIAL_BIOLOGICAL: 'MATERIAL_BIOLOGICAL', // VF = 1.00
  ENERGY_RECOVERY: 'ENERGY_RECOVERY',         // VF = 0.50
  DISPOSAL_OR_UNUSED: 'DISPOSAL_OR_UNUSED',    // VF = 0.00

  // 5-Tier Biorefinery Hierarchy from Nazir et al. (2025/2026 LCA Research)
  CASCADING_BIOREFINERY_NADES: 'CASCADING_BIOREFINERY_NADES', // VF = 1.00 (Tier 1: S5)
  ORGANIC_SOIL_AMENDMENT: 'ORGANIC_SOIL_AMENDMENT',           // VF = 0.85 (Tier 2: S1, S3)
  FOOD_GRADE_UPCYCLING: 'FOOD_GRADE_UPCYCLING',               // VF = 0.75 (Tier 3: S4)
  THERMAL_ENERGY_RECOVERY: 'THERMAL_ENERGY_RECOVERY',         // VF = 0.50 (Tier 4: S2, S3)
  UNMANAGED_DISPOSAL: 'UNMANAGED_DISPOSAL'                    // VF = 0.00 (Tier 5: S0)
};

export const ValorizationFactors = {
  // Legacy
  [PathwayCategory.MATERIAL_BIOLOGICAL]: 1.00,
  [PathwayCategory.ENERGY_RECOVERY]: 0.50,
  [PathwayCategory.DISPOSAL_OR_UNUSED]: 0.00,

  // 5-Tier Biorefinery Hierarchy (Nazir et al., 2026)
  [PathwayCategory.CASCADING_BIOREFINERY_NADES]: 1.00,
  [PathwayCategory.ORGANIC_SOIL_AMENDMENT]: 0.85,
  [PathwayCategory.FOOD_GRADE_UPCYCLING]: 0.75,
  [PathwayCategory.THERMAL_ENERGY_RECOVERY]: 0.50,
  [PathwayCategory.UNMANAGED_DISPOSAL]: 0.00
};

export const SafeguardStatus = {
  PASS: 'PASS',
  FAIL: 'FAIL',
  UNKNOWN: 'UNKNOWN'
};

export const SafeguardIssues = {
  FORCED_LABOR: 'FORCED_LABOR',
  CHILD_LABOR: 'CHILD_LABOR',
  DEFORESTATION: 'DEFORESTATION',
  BANNED_PESTICIDES: 'BANNED_PESTICIDES',
  SEVERE_POLLUTION: 'SEVERE_POLLUTION'
};

export const CalculationStatus = {
  DRAFT: 'DRAFT',
  READY_FOR_REVIEW: 'READY_FOR_REVIEW',
  VERIFIED: 'VERIFIED',
  PUBLISHED: 'PUBLISHED',
  BLOCKED: 'BLOCKED'
};

export const ApplicabilityType = {
  APPLICABLE: 'APPLICABLE',
  NOT_APPLICABLE: 'NOT_APPLICABLE'
};

export const ManagerialCategory = {
  LOW: 'rendah',         // 0 - <40
  EARLY: 'awal',         // 40 - <60
  DEVELOPING: 'berkembang', // 60 - <80
  HIGH: 'tinggi'         // 80 - 100
};

export function getManagerialCategory(score) {
  if (score === null || score === undefined || isNaN(score)) return 'N/A';
  if (score < 40) return ManagerialCategory.LOW;
  if (score < 60) return ManagerialCategory.EARLY;
  if (score < 80) return ManagerialCategory.DEVELOPING;
  return ManagerialCategory.HIGH;
}
