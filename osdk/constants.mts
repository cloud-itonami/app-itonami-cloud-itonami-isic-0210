export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0210" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-021-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.silvicultureforestcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0210" as const;
export const ONTOLOGY_DISPLAY_NAME = "Silviculture Forest Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Back-office coordination ontology for community silviculture operations covering stand assessment, field-operation scheduling, forest-health monitoring, and supply procurement under a governed-actor p" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/silviculture-forest-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ForestStand": "standId",
  "FieldOperation": "operationId",
  "ForestHealthConcern": "concernId",
  "SupplyOrder": "orderId",
  "AuditLedgerEntry": "entryId",
  "ForesterAssignment": "assignmentId"
} as const;
export const ACTION_BINDINGS = {
  "log-stand-assessment": {
    "objectType": "ForestStand",
    "primaryKey": "standId"
  },
  "propose-field-operation": {
    "objectType": "FieldOperation",
    "primaryKey": "operationId"
  },
  "flag-forest-health-concern": {
    "objectType": "ForestHealthConcern",
    "primaryKey": "concernId"
  },
  "order-supplies-proposal": {
    "objectType": "SupplyOrder",
    "primaryKey": "orderId"
  },
  "approve-field-operation": {
    "objectType": "FieldOperation",
    "primaryKey": "operationId"
  },
  "assign-forester-to-stand": {
    "objectType": "ForesterAssignment",
    "primaryKey": "assignmentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
