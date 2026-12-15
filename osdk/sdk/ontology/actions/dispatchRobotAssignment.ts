import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchRobotAssignment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batteryLevelPct: {
      displayName: 'BatteryLevelPct';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
      nullable: true;
      type: 'string';
    };
    isOnline: {
      displayName: 'IsOnline';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastPingAt: {
      displayName: 'LastPingAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotType: {
      displayName: 'RobotType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    telemetryEndpoint: {
      displayName: 'TelemetryEndpoint';
      multiplicity: false;
      nullable: false;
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
   * Assigns a survey robot to execute a governor-approved excavation operation, gated by human-approval interrupt if required.
   */
  export interface Params {
    readonly batteryLevelPct?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isOnline?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastPingAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly robotId: ActionParam.PrimitiveType<'string'>;

    readonly robotType: ActionParam.PrimitiveType<'string'>;

    readonly telemetryEndpoint: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a survey robot to execute a governor-approved excavation operation, gated by human-approval interrupt if required.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchRobotAssignment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchRobotAssignment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a survey robot to execute a governor-approved excavation operation, gated by human-approval interrupt if required.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [batteryLevelPct]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isOnline]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastPingAt
 * @param {ActionParam.PrimitiveType<"string">} robotId
 * @param {ActionParam.PrimitiveType<"string">} robotType
 * @param {ActionParam.PrimitiveType<"string">} telemetryEndpoint
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchRobotAssignment extends ActionDefinition<dispatchRobotAssignment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchRobotAssignment';
    description: 'Assigns a survey robot to execute a governor-approved excavation operation, gated by human-approval interrupt if required.';
    displayName: 'Dispatch Robot Assignment';
    modifiedEntities: {
      SurveyRobot: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchRobotAssignment.ParamsDefinition;
    rid: 'ri.action.dispatch-robot-assignment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-robot-assignment';

    signatures: dispatchRobotAssignment.Signatures;
  };
  apiName: 'dispatchRobotAssignment';
  type: 'action';
  unsanitizedApiName: 'dispatch-robot-assignment';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchRobotAssignment: dispatchRobotAssignment = {
  apiName: 'dispatchRobotAssignment',
  type: 'action',
  unsanitizedApiName: 'dispatch-robot-assignment',
  osdkMetadata: $osdkMetadata,
};
