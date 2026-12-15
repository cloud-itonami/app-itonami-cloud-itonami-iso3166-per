import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-per under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSupplierEntity = defineObject({
  apiName: "SupplierEntity",
  displayName: "Supplier Entity",
  pluralDisplayName: "Supplier Entitys",
  description: "A registered supplier or MSME participating in Peru's public procurement system, tracked through market-entry phases.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rucNumber: str(),
    legalName: str(),
    iso3166Code: str(),
    registrationDate: ts(),
    rucVerified: bool(),
    msmeClassification: str(),
    cultureEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteComplianceRecord = defineObject({
  apiName: "StatuteComplianceRecord",
  displayName: "Statute Compliance Record",
  pluralDisplayName: "Statute Compliance Records",
  description: "A compliance record linking a supplier to a specific statute or regulation, tracking verification status and audit trail.",
  primaryKeyPropertyApiName: "complianceId",
  titlePropertyApiName: "complianceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    complianceId: str(),
    statuteCode: str(),
    complianceStatus: str(),
    verificationDate: ts(),
    sourceUrl: str(),
    retrievedAt: ts(),
    auditLedgerEntry: str(),
    entityId: str(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegionalCultureEntry = defineObject({
  apiName: "RegionalCultureEntry",
  displayName: "Regional Culture Catalog Entry",
  pluralDisplayName: "Regional Culture Catalog Entrys",
  description: "A single entry in Peru's country-level regional-culture catalog, covering national dishes, protected products, crafts, festivals, and heritage sites.",
  primaryKeyPropertyApiName: "cultureEntryId",
  titlePropertyApiName: "cultureEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cultureEntryId: str(),
    category: str(),
    nameEs: str(),
    nameEn: str(),
    regionCode: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A defined phase in the market-entry lifecycle for a supplier, governed by the market-entry-compliance governor.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    phaseOrder: int(),
    governorStatus: str(),
    startedAt: ts(),
    completedAt: ts(),
    isBlocking: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRegistryRecord = defineObject({
  apiName: "ProcurementRegistryRecord",
  displayName: "Procurement Registry Record",
  pluralDisplayName: "Procurement Registry Records",
  description: "A record in the public procurement registry tracking supplier participation in government tenders and contracts.",
  primaryKeyPropertyApiName: "registryId",
  titlePropertyApiName: "registryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registryId: str(),
    tenderId: str(),
    procurementEntity: str(),
    estimatedValue: dbl(),
    publicationDate: ts(),
    crossBorderFlag: bool(),
    transparencyLevel: str(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSupplierComplianceRecords = defineLink({
  apiName: "supplierComplianceRecords",
  one: {
    object: objSupplierEntity,
    metadata: {
      apiName: "supplier",
      displayName: "supplier",
      pluralDisplayName: "supplier",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteComplianceRecord,
    metadata: {
      apiName: "complianceRecords",
      displayName: "complianceRecords",
      pluralDisplayName: "complianceRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplierMarketEntryPhases = defineLink({
  apiName: "supplierMarketEntryPhases",
  one: {
    object: objSupplierEntity,
    metadata: {
      apiName: "supplierViaSupplierMarketEntryPhases",
      displayName: "supplierViaSupplierMarketEntryPhases",
      pluralDisplayName: "supplierViaSupplierMarketEntryPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplierProcurementParticipation = defineLink({
  apiName: "supplierProcurementParticipation",
  one: {
    object: objSupplierEntity,
    metadata: {
      apiName: "supplierViaSupplierProcurementParticipation",
      displayName: "supplierViaSupplierProcurementParticipation",
      pluralDisplayName: "supplierViaSupplierProcurementParticipation",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegistryRecord,
    metadata: {
      apiName: "procurementRecords",
      displayName: "procurementRecords",
      pluralDisplayName: "procurementRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseComplianceGate = defineLink({
  apiName: "phaseComplianceGate",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteComplianceRecord,
    metadata: {
      apiName: "requiredComplianceRecords",
      displayName: "requiredComplianceRecords",
      pluralDisplayName: "requiredComplianceRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkCultureEntrySupplierRelevance = defineLink({
  apiName: "cultureEntrySupplierRelevance",
  one: {
    object: objRegionalCultureEntry,
    metadata: {
      apiName: "cultureEntry",
      displayName: "cultureEntry",
      pluralDisplayName: "cultureEntry",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplierEntity,
    metadata: {
      apiName: "relevantSuppliers",
      displayName: "relevantSuppliers",
      pluralDisplayName: "relevantSuppliers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cultureEntryId",
});

export const actionVerifyRucNumber = defineCreateObjectAction({
  objectType: objSupplierEntity,
  apiName: "verify-ruc-number",
  displayName: "Verify RUC Number",
  description: "Verify the supplier's RUC number against SUNAT records and update the rucVerified flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rucNumber: reqStr(),
    legalName: reqStr(),
    iso3166Code: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Advance a supplier's market-entry lifecycle to the next phase, subject to governor approval and compliance gates.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    governorStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordStatuteCompliance = defineCreateObjectAction({
  objectType: objStatuteComplianceRecord,
  apiName: "record-statute-compliance",
  displayName: "Record Statute Compliance",
  description: "Create or update a statute compliance record with provenance URL and retrieval timestamp.",
  status: "active",
  parameterConfiguration: {
    complianceId: reqStr(),
    statuteCode: reqStr(),
    complianceStatus: reqStr(),
    verificationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCultureCatalogEntry = defineCreateObjectAction({
  objectType: objRegionalCultureEntry,
  apiName: "register-culture-catalog-entry",
  displayName: "Register Culture Catalog Entry",
  description: "Add a new entry to the regional-culture catalog with mandatory source citation and spec-basis confirmation.",
  status: "active",
  parameterConfiguration: {
    cultureEntryId: reqStr(),
    category: reqStr(),
    nameEs: reqStr(),
    nameEn: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishProcurementRegistry = defineCreateObjectAction({
  objectType: objProcurementRegistryRecord,
  apiName: "publish-procurement-registry",
  displayName: "Publish Procurement Registry Record",
  description: "Publish a new procurement registry record for a government tender with transparency classification.",
  status: "active",
  parameterConfiguration: {
    registryId: reqStr(),
    tenderId: reqStr(),
    procurementEntity: reqStr(),
    estimatedValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
