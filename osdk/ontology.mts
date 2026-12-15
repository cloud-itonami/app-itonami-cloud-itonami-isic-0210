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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-0210 under ADR-2608130100 and ADR-0093.",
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

export const objForestStand = defineObject({
  apiName: "ForestStand",
  displayName: "Forest Stand",
  pluralDisplayName: "Forest Stands",
  description: "A forest stand inventory record containing growth data, species composition, and assessment metrics logged by the silviculture advisor.",
  primaryKeyPropertyApiName: "standId",
  titlePropertyApiName: "standId",
  implementsInterfaces: interfaceMapping,
  properties: {
    standId: str(),
    standName: str(),
    speciesComposition: str(),
    basalAreaPerHectare: dbl(),
    averageDiameterCm: dbl(),
    standAgeYears: int(),
    lastAssessedAt: ts(),
    assignmentId: str(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldOperation = defineObject({
  apiName: "FieldOperation",
  displayName: "Field Operation",
  pluralDisplayName: "Field Operations",
  description: "A proposed or scheduled silviculture field operation such as planting, thinning, or harvest, requiring human forester approval before execution.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    operationType: str(),
    scheduledDate: ts(),
    targetStandId: str(),
    estimatedYieldCubicMeters: dbl(),
    approvedByForester: bool(),
    approvalTimestamp: ts(),
    standId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objForestHealthConcern = defineObject({
  apiName: "ForestHealthConcern",
  displayName: "Forest Health Concern",
  pluralDisplayName: "Forest Health Concerns",
  description: "A flagged pest, disease, or wildfire risk that always escalates to human review and cannot be auto-resolved by the advisor.",
  primaryKeyPropertyApiName: "concernId",
  titlePropertyApiName: "concernId",
  implementsInterfaces: interfaceMapping,
  properties: {
    concernId: str(),
    concernType: str(),
    severityLevel: int(),
    affectedStandId: str(),
    detectedAt: ts(),
    escalatedToForester: bool(),
    resolutionStatus: str(),
    standId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A procurement proposal for seedlings, equipment, or other silviculture supplies requiring human authorization.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    orderType: str(),
    itemDescription: str(),
    quantity: int(),
    estimatedCostYen: dbl(),
    requestedByStandId: str(),
    proposedAt: ts(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only record of every advisor proposal, governor decision, and human action in the silviculture coordination pipeline.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionType: str(),
    actorIdentity: str(),
    targetEntityId: str(),
    recordedAt: ts(),
    governorDecision: str(),
    ledgerHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objForesterAssignment = defineObject({
  apiName: "ForesterAssignment",
  displayName: "Forester Assignment",
  pluralDisplayName: "Forester Assignments",
  description: "A record linking a human forester to specific stands, operations, or concerns they are responsible for reviewing and approving.",
  primaryKeyPropertyApiName: "assignmentId",
  titlePropertyApiName: "assignmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assignmentId: str(),
    foresterName: str(),
    foresterRole: str(),
    assignedStandIds: str(),
    activeFrom: ts(),
    activeUntil: ts(),
    isPrimary: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStandHasFieldOperation = defineLink({
  apiName: "standHasFieldOperation",
  one: {
    object: objForestStand,
    metadata: {
      apiName: "fieldOperations",
      displayName: "fieldOperations",
      pluralDisplayName: "fieldOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldOperation,
    metadata: {
      apiName: "stand",
      displayName: "stand",
      pluralDisplayName: "stand",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "standId",
});

export const linkStandHasHealthConcern = defineLink({
  apiName: "standHasHealthConcern",
  one: {
    object: objForestStand,
    metadata: {
      apiName: "healthConcerns",
      displayName: "healthConcerns",
      pluralDisplayName: "healthConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForestHealthConcern,
    metadata: {
      apiName: "stand",
      displayName: "stand",
      pluralDisplayName: "stand",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "standId",
});

export const linkFieldOperationRequiresSupply = defineLink({
  apiName: "fieldOperationRequiresSupply",
  one: {
    object: objFieldOperation,
    metadata: {
      apiName: "requiredSupplies",
      displayName: "requiredSupplies",
      pluralDisplayName: "requiredSupplies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "fieldOperation",
      displayName: "fieldOperation",
      pluralDisplayName: "fieldOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkForesterAssignedToStand = defineLink({
  apiName: "foresterAssignedToStand",
  one: {
    object: objForesterAssignment,
    metadata: {
      apiName: "assignedStands",
      displayName: "assignedStands",
      pluralDisplayName: "assignedStands",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForestStand,
    metadata: {
      apiName: "foresterAssignment",
      displayName: "foresterAssignment",
      pluralDisplayName: "foresterAssignment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assignmentId",
});

export const linkAuditEntryReferencesEntity = defineLink({
  apiName: "auditEntryReferencesEntity",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "referencedStands",
      displayName: "referencedStands",
      pluralDisplayName: "referencedStands",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForestStand,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const actionLogStandAssessment = defineCreateObjectAction({
  objectType: objForestStand,
  apiName: "log-stand-assessment",
  displayName: "Log Stand Assessment",
  description: "Records new growth data, species composition, and assessment metrics for a forest stand. Creates or updates a ForestStand record with the latest inventory data.",
  status: "active",
  parameterConfiguration: {
    standId: reqStr(),
    standName: reqStr(),
    speciesComposition: reqStr(),
    basalAreaPerHectare: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeFieldOperation = defineCreateObjectAction({
  objectType: objFieldOperation,
  apiName: "propose-field-operation",
  displayName: "Propose Field Operation",
  description: "Creates a new field operation proposal (planting, thinning, or harvest) linked to a target forest stand. The proposal is routed through the governor and requires human forester app",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    operationType: reqStr(),
    scheduledDate: reqTs(),
    targetStandId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagForestHealthConcern = defineCreateObjectAction({
  objectType: objForestHealthConcern,
  apiName: "flag-forest-health-concern",
  displayName: "Flag Forest Health Concern",
  description: "Escalates a pest, disease, or wildfire risk detection. This action always escalates to human forester review and cannot be auto-resolved by the advisor.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    concernType: reqStr(),
    severityLevel: reqInt(),
    affectedStandId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOrderSuppliesProposal = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "order-supplies-proposal",
  displayName: "Order Supplies Proposal",
  description: "Proposes procurement of seedlings, equipment, or other supplies needed for a field operation or stand maintenance. Requires human forester authorization.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    orderType: reqStr(),
    itemDescription: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveFieldOperation = defineCreateObjectAction({
  objectType: objFieldOperation,
  apiName: "approve-field-operation",
  displayName: "Approve Field Operation",
  description: "Records a human forester's approval or rejection of a proposed field operation. Updates the approval status and appends the decision to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    operationType: reqStr(),
    scheduledDate: reqTs(),
    targetStandId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignForesterToStand = defineCreateObjectAction({
  objectType: objForesterAssignment,
  apiName: "assign-forester-to-stand",
  displayName: "Assign Forester to Stand",
  description: "Creates or updates a forester assignment linking a human forester to specific forest stands for review and approval authority.",
  status: "active",
  parameterConfiguration: {
    assignmentId: reqStr(),
    foresterName: reqStr(),
    foresterRole: reqStr(),
    assignedStandIds: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
