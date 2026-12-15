export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7122" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-712-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.floortilesitecoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7122" as const;
export const ONTOLOGY_DISPLAY_NAME = "Floor Laying & Tile Setting Site Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 7122 floor-laying and tile-setting job-site scheduling, crew management, and supply coordination under a governor-gated actor pattern." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/floor-tile-site-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "InstallationSite": "siteId",
  "CrewMember": "crewMemberId",
  "SupplyOrder": "orderId",
  "WorkTask": "taskId",
  "GovernorDecision": "decisionId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "create-installation-site": {
    "objectType": "InstallationSite",
    "primaryKey": "siteId"
  },
  "assign-crew-to-task": {
    "objectType": "WorkTask",
    "primaryKey": "taskId"
  },
  "submit-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "orderId"
  },
  "request-governor-approval": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
