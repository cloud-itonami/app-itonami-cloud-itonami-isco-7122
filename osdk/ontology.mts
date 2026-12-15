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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7122 under ADR-2608130100 and ADR-0093.",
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

export const objInstallationSite = defineObject({
  apiName: "InstallationSite",
  displayName: "Installation Site",
  pluralDisplayName: "Installation Sites",
  description: "A physical job-site where floor laying or tile setting work is scheduled and coordinated.",
  primaryKeyPropertyApiName: "siteId",
  titlePropertyApiName: "siteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    siteId: str(),
    siteName: str(),
    floorAreaSquareMeters: dbl(),
    siteStatus: str(),
    startDate: ts(),
    endDate: ts(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewMember = defineObject({
  apiName: "CrewMember",
  displayName: "Crew Member",
  pluralDisplayName: "Crew Members",
  description: "An individual worker assigned to a floor-laying or tile-setting crew for site operations.",
  primaryKeyPropertyApiName: "crewMemberId",
  titlePropertyApiName: "crewMemberId",
  implementsInterfaces: interfaceMapping,
  properties: {
    crewMemberId: str(),
    memberName: str(),
    role: str(),
    certificationLevel: int(),
    isActive: bool(),
    lastUpdated: ts(),
    siteId: str(),
    taskId: str(),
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
  description: "A procurement order for tiles, adhesive, grout, or other materials needed at an installation site.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    materialType: str(),
    quantity: int(),
    unitCost: dbl(),
    deliveryDate: ts(),
    orderStatus: str(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkTask = defineObject({
  apiName: "WorkTask",
  displayName: "Work Task",
  pluralDisplayName: "Work Tasks",
  description: "A discrete unit of floor-laying or tile-setting work scheduled within an installation site.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    taskDescription: str(),
    estimatedHours: dbl(),
    taskStatus: str(),
    priority: int(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A governance decision record produced by the FloorTileGovernor to approve, hold, or escalate site operations.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionType: str(),
    reasoning: str(),
    requiresApproval: bool(),
    decidedAt: ts(),
    governorVersion: str(),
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
  description: "An immutable record of an action or state change within the site coordination system for traceability.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionType: str(),
    actorId: str(),
    targetEntityId: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteHasCrewMembers = defineLink({
  apiName: "siteHasCrewMembers",
  one: {
    object: objInstallationSite,
    metadata: {
      apiName: "crewMembers",
      displayName: "crewMembers",
      pluralDisplayName: "crewMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewMember,
    metadata: {
      apiName: "installationSites",
      displayName: "installationSites",
      pluralDisplayName: "installationSites",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkSiteHasSupplyOrders = defineLink({
  apiName: "siteHasSupplyOrders",
  one: {
    object: objInstallationSite,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "installationSites",
      displayName: "installationSites",
      pluralDisplayName: "installationSites",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkSiteHasWorkTasks = defineLink({
  apiName: "siteHasWorkTasks",
  one: {
    object: objInstallationSite,
    metadata: {
      apiName: "workTasks",
      displayName: "workTasks",
      pluralDisplayName: "workTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkTask,
    metadata: {
      apiName: "installationSites",
      displayName: "installationSites",
      pluralDisplayName: "installationSites",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkWorkTaskAssignedToCrewMember = defineLink({
  apiName: "workTaskAssignedToCrewMember",
  one: {
    object: objWorkTask,
    metadata: {
      apiName: "assignedCrewMembers",
      displayName: "assignedCrewMembers",
      pluralDisplayName: "assignedCrewMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewMember,
    metadata: {
      apiName: "workTasks",
      displayName: "workTasks",
      pluralDisplayName: "workTasks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskId",
});

export const linkGovernorDecisionGovernsSite = defineLink({
  apiName: "governorDecisionGovernsSite",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governedSites",
      displayName: "governedSites",
      pluralDisplayName: "governedSites",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInstallationSite,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const actionCreateInstallationSite = defineCreateObjectAction({
  objectType: objInstallationSite,
  apiName: "create-installation-site",
  displayName: "Create Installation Site",
  description: "Create a new installation site record with initial scheduling parameters.",
  status: "active",
  parameterConfiguration: {
    siteId: reqStr(),
    siteName: reqStr(),
    floorAreaSquareMeters: reqDbl(),
    siteStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignCrewToTask = defineCreateObjectAction({
  objectType: objWorkTask,
  apiName: "assign-crew-to-task",
  displayName: "Assign Crew to Task",
  description: "Assign one or more crew members to a specific work task within a site.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskDescription: reqStr(),
    estimatedHours: reqDbl(),
    taskStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "submit-supply-order",
  displayName: "Submit Supply Order",
  description: "Create and submit a new supply order for materials needed at an installation site.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    materialType: reqStr(),
    quantity: reqInt(),
    unitCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRequestGovernorApproval = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "request-governor-approval",
  displayName: "Request Governor Approval",
  description: "Submit a site operation for governor review and approval under the actor-governor pattern.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionType: reqStr(),
    reasoning: reqStr(),
    requiresApproval: reqBool(),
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
  description: "Append an immutable audit ledger entry documenting a state change or action.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    targetEntityId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
