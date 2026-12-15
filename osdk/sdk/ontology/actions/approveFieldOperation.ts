import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveFieldOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalTimestamp: {
      displayName: 'ApprovalTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    approvedByForester: {
      displayName: 'ApprovedByForester';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    estimatedYieldCubicMeters: {
      displayName: 'EstimatedYieldCubicMeters';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationType: {
      displayName: 'OperationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledDate: {
      displayName: 'ScheduledDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    standId: {
      displayName: 'StandId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetStandId: {
      displayName: 'TargetStandId';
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
   * Records a human forester's approval or rejection of a proposed field operation. Updates the approval status and appends the decision to the audit ledger.
   */
  export interface Params {
    readonly approvalTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly approvedByForester?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedYieldCubicMeters?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operationId: ActionParam.PrimitiveType<'string'>;

    readonly operationType: ActionParam.PrimitiveType<'string'>;

    readonly scheduledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly standId?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetStandId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a human forester's approval or rejection of a proposed field operation. Updates the approval status and appends the decision to the audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveFieldOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveFieldOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a human forester's approval or rejection of a proposed field operation. Updates the approval status and appends the decision to the audit ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [approvalTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} [approvedByForester]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} [estimatedYieldCubicMeters]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} operationId
 * @param {ActionParam.PrimitiveType<"string">} operationType
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDate
 * @param {ActionParam.PrimitiveType<"string">} [standId]
 * @param {ActionParam.PrimitiveType<"string">} targetStandId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveFieldOperation extends ActionDefinition<approveFieldOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveFieldOperation';
    description: "Records a human forester's approval or rejection of a proposed field operation. Updates the approval status and appends the decision to the audit ledger.";
    displayName: 'Approve Field Operation';
    modifiedEntities: {
      FieldOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: approveFieldOperation.ParamsDefinition;
    rid: 'ri.action.approve-field-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-field-operation';

    signatures: approveFieldOperation.Signatures;
  };
  apiName: 'approveFieldOperation';
  type: 'action';
  unsanitizedApiName: 'approve-field-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveFieldOperation: approveFieldOperation = {
  apiName: 'approveFieldOperation',
  type: 'action',
  unsanitizedApiName: 'approve-field-operation',
  osdkMetadata: $osdkMetadata,
};
