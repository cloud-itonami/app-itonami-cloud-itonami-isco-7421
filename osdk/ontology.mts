import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objServiceCall = defineObject({
  apiName: "ServiceCall",
  displayName: "Service Call",
  pluralDisplayName: "Service Calls",
  description: "A customer-initiated electronics repair request tracked from intake through resolution.",
  primaryKeyPropertyApiName: "serviceCallId",
  titlePropertyApiName: "serviceCallId",
  implementsInterfaces: interfaceMapping,
  properties: {
    serviceCallId: str(),
    customerName: str(),
    deviceType: str(),
    faultDescription: str(),
    priorityLevel: int(),
    openedAt: ts(),
    resolvedAt: ts(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTechnician = defineObject({
  apiName: "Technician",
  displayName: "Technician",
  pluralDisplayName: "Technicians",
  description: "An electronics mechanic and servicer registered in the crew roster with skills, certifications, and availability.",
  primaryKeyPropertyApiName: "technicianId",
  titlePropertyApiName: "technicianId",
  implementsInterfaces: interfaceMapping,
  properties: {
    technicianId: str(),
    displayName: str(),
    certificationLevel: str(),
    specializations: str(),
    currentAvailability: bool(),
    lastActiveAt: ts(),
    serviceCallId: str(),
    dispatchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPartsOrder = defineObject({
  apiName: "PartsOrder",
  displayName: "Parts Order",
  pluralDisplayName: "Parts Orders",
  description: "A supply-coordination record for replacement components needed to fulfill a service call.",
  primaryKeyPropertyApiName: "partsOrderId",
  titlePropertyApiName: "partsOrderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    partsOrderId: str(),
    componentSku: str(),
    quantity: int(),
    estimatedCost: dbl(),
    orderedAt: ts(),
    deliveredAt: ts(),
    isDelivered: bool(),
    serviceCallId: str(),
    dispatchId: str(),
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
  description: "An immutable audit-ledger entry recording a governor-gated approval or escalation decision.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionOutcome: str(),
    governorRationale: str(),
    decidedAt: ts(),
    requiresHumanReview: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldDispatch = defineObject({
  apiName: "FieldDispatch",
  displayName: "Field Dispatch",
  pluralDisplayName: "Field Dispatchs",
  description: "A dispatch record linking a technician to a service call for on-site or remote repair work.",
  primaryKeyPropertyApiName: "dispatchId",
  titlePropertyApiName: "dispatchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    dispatchId: str(),
    dispatchStatus: str(),
    estimatedTravelMinutes: int(),
    dispatchedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkServiceCallAssignedToTechnician = defineLink({
  apiName: "serviceCallAssignedToTechnician",
  one: {
    object: objServiceCall,
    metadata: {
      apiName: "assignedTechnicians",
      displayName: "assignedTechnicians",
      pluralDisplayName: "assignedTechnicians",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTechnician,
    metadata: {
      apiName: "relatedServiceCalls",
      displayName: "relatedServiceCalls",
      pluralDisplayName: "relatedServiceCalls",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "serviceCallId",
});

export const linkServiceCallRequiresParts = defineLink({
  apiName: "serviceCallRequiresParts",
  one: {
    object: objServiceCall,
    metadata: {
      apiName: "requiredPartsOrders",
      displayName: "requiredPartsOrders",
      pluralDisplayName: "requiredPartsOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPartsOrder,
    metadata: {
      apiName: "supportingServiceCalls",
      displayName: "supportingServiceCalls",
      pluralDisplayName: "supportingServiceCalls",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "serviceCallId",
});

export const linkDispatchLinksTechnicianToServiceCall = defineLink({
  apiName: "dispatchLinksTechnicianToServiceCall",
  one: {
    object: objFieldDispatch,
    metadata: {
      apiName: "dispatchedTechnicians",
      displayName: "dispatchedTechnicians",
      pluralDisplayName: "dispatchedTechnicians",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTechnician,
    metadata: {
      apiName: "dispatchRecords",
      displayName: "dispatchRecords",
      pluralDisplayName: "dispatchRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "dispatchId",
});

export const linkGovernorDecisionGovernsServiceCall = defineLink({
  apiName: "governorDecisionGovernsServiceCall",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governedServiceCalls",
      displayName: "governedServiceCalls",
      pluralDisplayName: "governedServiceCalls",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceCall,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkDispatchRequiresPartsOrder = defineLink({
  apiName: "dispatchRequiresPartsOrder",
  one: {
    object: objFieldDispatch,
    metadata: {
      apiName: "requiredPartsOrders",
      displayName: "requiredPartsOrders",
      pluralDisplayName: "requiredPartsOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPartsOrder,
    metadata: {
      apiName: "dispatchRecords",
      displayName: "dispatchRecords",
      pluralDisplayName: "dispatchRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "dispatchId",
});

export const actionOpenServiceCall = defineCreateObjectAction({
  objectType: objServiceCall,
  apiName: "open-service-call",
  displayName: "Open Service Call",
  description: "Create a new service call record from customer intake data.",
  status: "active",
  parameterConfiguration: {
    serviceCallId: reqStr(),
    customerName: reqStr(),
    deviceType: reqStr(),
    faultDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchTechnician = defineCreateObjectAction({
  objectType: objFieldDispatch,
  apiName: "dispatch-technician",
  displayName: "Dispatch Technician",
  description: "Assign an available technician to a service call and create a dispatch record.",
  status: "active",
  parameterConfiguration: {
    dispatchId: reqStr(),
    dispatchStatus: reqStr(),
    estimatedTravelMinutes: reqInt(),
    dispatchedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOrderReplacementParts = defineCreateObjectAction({
  objectType: objPartsOrder,
  apiName: "order-replacement-parts",
  displayName: "Order Replacement Parts",
  description: "Place a parts order linked to a service call requiring component replacement.",
  status: "active",
  parameterConfiguration: {
    partsOrderId: reqStr(),
    componentSku: reqStr(),
    quantity: reqInt(),
    estimatedCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Log a governor approval, rejection, or escalation decision to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    governorRationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteServiceCall = defineCreateObjectAction({
  objectType: objServiceCall,
  apiName: "complete-service-call",
  displayName: "Complete Service Call",
  description: "Mark a service call as resolved after all dispatches and parts orders are fulfilled.",
  status: "active",
  parameterConfiguration: {
    serviceCallId: reqStr(),
    customerName: reqStr(),
    deviceType: reqStr(),
    faultDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
