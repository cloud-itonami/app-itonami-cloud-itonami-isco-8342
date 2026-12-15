export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8342" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-834-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.earthmovingisco8342" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8342" as const;
export const ONTOLOGY_DISPLAY_NAME = "Earthmoving Operations Governance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 8342 earthmoving plant operations, governing excavation proposals through a langgraph pipeline with hard safety invariants on cleared-depth ceilings and cleared-zone membership." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/earthmoving-isco-8342-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ExcavationSite": "siteId",
  "ExcavationProposal": "proposalId",
  "EarthmovingAdvisor": "advisorId",
  "EarthmovingGovernor": "governorId",
  "SurveyRobot": "robotId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "submit-excavation-proposal": {
    "objectType": "ExcavationProposal",
    "primaryKey": "proposalId"
  },
  "run-advisor-evaluation": {
    "objectType": "EarthmovingAdvisor",
    "primaryKey": "advisorId"
  },
  "govern-proposal-decision": {
    "objectType": "EarthmovingGovernor",
    "primaryKey": "governorId"
  },
  "dispatch-robot-assignment": {
    "objectType": "SurveyRobot",
    "primaryKey": "robotId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
