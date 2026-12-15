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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-8342 under ADR-2608130100 and ADR-0093.",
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

export const objExcavationSite = defineObject({
  apiName: "ExcavationSite",
  displayName: "Excavation Site",
  pluralDisplayName: "Excavation Sites",
  description: "A registered earthmoving site with utility-cleared depth ceilings and cleared-zone membership.",
  primaryKeyPropertyApiName: "siteId",
  titlePropertyApiName: "siteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    siteId: str(),
    siteName: str(),
    clearedDepthCeilingMm: int(),
    clearedZones: str(),
    registeredAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExcavationProposal = defineObject({
  apiName: "ExcavationProposal",
  displayName: "Excavation Proposal",
  pluralDisplayName: "Excavation Proposals",
  description: "A proposed excavation plan submitted for governance review, containing depth and zone parameters.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    proposedDepthMm: int(),
    proposedZone: str(),
    submittedAt: ts(),
    status: str(),
    operatorBadgeId: str(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEarthmovingAdvisor = defineObject({
  apiName: "EarthmovingAdvisor",
  displayName: "Earthmoving Advisor",
  pluralDisplayName: "Earthmoving Advisors",
  description: "The langgraph advisor node that evaluates excavation proposals against site constraints and physics models.",
  primaryKeyPropertyApiName: "advisorId",
  titlePropertyApiName: "advisorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    advisorId: str(),
    physicsModelVersion: str(),
    lastRunAt: ts(),
    recommendation: str(),
    confidenceScore: dbl(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEarthmovingGovernor = defineObject({
  apiName: "EarthmovingGovernor",
  displayName: "Earthmoving Governor",
  pluralDisplayName: "Earthmoving Governors",
  description: "The langgraph governor node that gates hardware dispatch, enforcing cleared-depth and cleared-zone invariants.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    hardInvariantCount: int(),
    lastDecisionAt: ts(),
    decisionOutcome: str(),
    humanApprovalRequired: bool(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSurveyRobot = defineObject({
  apiName: "SurveyRobot",
  displayName: "Survey Robot",
  pluralDisplayName: "Survey Robots",
  description: "An autonomous survey and grade-checking robot that may execute gated operations approved by the governor.",
  primaryKeyPropertyApiName: "robotId",
  titlePropertyApiName: "robotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    robotId: str(),
    robotType: str(),
    telemetryEndpoint: str(),
    lastPingAt: ts(),
    isOnline: bool(),
    batteryLevelPct: dbl(),
    governorId: str(),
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
  description: "An immutable audit record of a governance decision or robot action within the earthmoving pipeline.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionType: str(),
    actorBadgeId: str(),
    recordedAt: ts(),
    invariantCheckPassed: bool(),
    notes: str(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteHasProposal = defineLink({
  apiName: "siteHasProposal",
  one: {
    object: objExcavationSite,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExcavationProposal,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkProposalEvaluatedBy = defineLink({
  apiName: "proposalEvaluatedBy",
  one: {
    object: objExcavationProposal,
    metadata: {
      apiName: "evaluations",
      displayName: "evaluations",
      pluralDisplayName: "evaluations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEarthmovingAdvisor,
    metadata: {
      apiName: "proposal",
      displayName: "proposal",
      pluralDisplayName: "proposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkProposalGatedBy = defineLink({
  apiName: "proposalGatedBy",
  one: {
    object: objExcavationProposal,
    metadata: {
      apiName: "governanceRecords",
      displayName: "governanceRecords",
      pluralDisplayName: "governanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEarthmovingGovernor,
    metadata: {
      apiName: "proposal",
      displayName: "proposal",
      pluralDisplayName: "proposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkGovernorDispatchesTo = defineLink({
  apiName: "governorDispatchesTo",
  one: {
    object: objEarthmovingGovernor,
    metadata: {
      apiName: "dispatchedRobots",
      displayName: "dispatchedRobots",
      pluralDisplayName: "dispatchedRobots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSurveyRobot,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkGovernanceRecordedIn = defineLink({
  apiName: "governanceRecordedIn",
  one: {
    object: objEarthmovingGovernor,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const actionSubmitExcavationProposal = defineCreateObjectAction({
  objectType: objExcavationProposal,
  apiName: "submit-excavation-proposal",
  displayName: "Submit Excavation Proposal",
  description: "Creates a new excavation proposal and routes it into the langgraph intake stage for advisor evaluation.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    proposedDepthMm: reqInt(),
    proposedZone: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunAdvisorEvaluation = defineCreateObjectAction({
  objectType: objEarthmovingAdvisor,
  apiName: "run-advisor-evaluation",
  displayName: "Run Advisor Evaluation",
  description: "Triggers the advisor node to evaluate a proposal against site constraints and physics models, producing a recommendation.",
  status: "active",
  parameterConfiguration: {
    advisorId: reqStr(),
    physicsModelVersion: reqStr(),
    lastRunAt: reqTs(),
    recommendation: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGovernProposalDecision = defineCreateObjectAction({
  objectType: objEarthmovingGovernor,
  apiName: "govern-proposal-decision",
  displayName: "Govern Proposal Decision",
  description: "Executes the governor node to gate the proposal, enforcing cleared-depth ceiling and cleared-zone membership invariants.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    hardInvariantCount: reqInt(),
    lastDecisionAt: reqTs(),
    decisionOutcome: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRobotAssignment = defineCreateObjectAction({
  objectType: objSurveyRobot,
  apiName: "dispatch-robot-assignment",
  displayName: "Dispatch Robot Assignment",
  description: "Assigns a survey robot to execute a governor-approved excavation operation, gated by human-approval interrupt if required.",
  status: "active",
  parameterConfiguration: {
    robotId: reqStr(),
    robotType: reqStr(),
    telemetryEndpoint: reqStr(),
    lastPingAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable audit record to the ledger for any governance decision or robot dispatch action.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actionType: reqStr(),
    actorBadgeId: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
