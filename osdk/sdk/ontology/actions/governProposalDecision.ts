import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace governProposalDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionOutcome: {
      displayName: 'DecisionOutcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hardInvariantCount: {
      displayName: 'HardInvariantCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    humanApprovalRequired: {
      displayName: 'HumanApprovalRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastDecisionAt: {
      displayName: 'LastDecisionAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Executes the governor node to gate the proposal, enforcing cleared-depth ceiling and cleared-zone membership invariants.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionOutcome: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId: ActionParam.PrimitiveType<'string'>;

    readonly hardInvariantCount: ActionParam.PrimitiveType<'integer'>;

    readonly humanApprovalRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastDecisionAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly proposalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes the governor node to gate the proposal, enforcing cleared-depth ceiling and cleared-zone membership invariants.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: governProposalDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<governProposalDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes the governor node to gate the proposal, enforcing cleared-depth ceiling and cleared-zone membership invariants.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionOutcome
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorId
 * @param {ActionParam.PrimitiveType<"integer">} hardInvariantCount
 * @param {ActionParam.PrimitiveType<"boolean">} [humanApprovalRequired]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastDecisionAt
 * @param {ActionParam.PrimitiveType<"string">} [proposalId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface governProposalDecision extends ActionDefinition<governProposalDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'governProposalDecision';
    description: 'Executes the governor node to gate the proposal, enforcing cleared-depth ceiling and cleared-zone membership invariants.';
    displayName: 'Govern Proposal Decision';
    modifiedEntities: {
      EarthmovingGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: governProposalDecision.ParamsDefinition;
    rid: 'ri.action.govern-proposal-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'govern-proposal-decision';

    signatures: governProposalDecision.Signatures;
  };
  apiName: 'governProposalDecision';
  type: 'action';
  unsanitizedApiName: 'govern-proposal-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const governProposalDecision: governProposalDecision = {
  apiName: 'governProposalDecision',
  type: 'action',
  unsanitizedApiName: 'govern-proposal-decision',
  osdkMetadata: $osdkMetadata,
};
