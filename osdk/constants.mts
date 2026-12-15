export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-per" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.permarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Per" as const;
export const ONTOLOGY_DISPLAY_NAME = "Peru Public-Sector Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Peru's public-sector market-entry and procurement compliance service, covering supplier registration, statute compliance, regional-culture catalog, and market-entry phase governance under" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/per-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SupplierEntity": "entityId",
  "StatuteComplianceRecord": "complianceId",
  "RegionalCultureEntry": "cultureEntryId",
  "MarketEntryPhase": "phaseId",
  "ProcurementRegistryRecord": "registryId"
} as const;
export const ACTION_BINDINGS = {
  "verify-ruc-number": {
    "objectType": "SupplierEntity",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "phaseId"
  },
  "record-statute-compliance": {
    "objectType": "StatuteComplianceRecord",
    "primaryKey": "complianceId"
  },
  "register-culture-catalog-entry": {
    "objectType": "RegionalCultureEntry",
    "primaryKey": "cultureEntryId"
  },
  "publish-procurement-registry": {
    "objectType": "ProcurementRegistryRecord",
    "primaryKey": "registryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
