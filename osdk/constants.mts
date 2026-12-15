export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7421" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-742-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.electronicsrepairservicecoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7421" as const;
export const ONTOLOGY_DISPLAY_NAME = "Electronics Repair Service Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 7421 (Electronics Mechanics and Servicers) covering technician dispatch, service-call tracking, parts supply coordination, and governor-gated decision workflows." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/electronics-repair-service-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ServiceCall": "serviceCallId",
  "Technician": "technicianId",
  "PartsOrder": "partsOrderId",
  "GovernorDecision": "decisionId",
  "FieldDispatch": "dispatchId"
} as const;
export const ACTION_BINDINGS = {
  "open-service-call": {
    "objectType": "ServiceCall",
    "primaryKey": "serviceCallId"
  },
  "dispatch-technician": {
    "objectType": "FieldDispatch",
    "primaryKey": "dispatchId"
  },
  "order-replacement-parts": {
    "objectType": "PartsOrder",
    "primaryKey": "partsOrderId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "complete-service-call": {
    "objectType": "ServiceCall",
    "primaryKey": "serviceCallId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
