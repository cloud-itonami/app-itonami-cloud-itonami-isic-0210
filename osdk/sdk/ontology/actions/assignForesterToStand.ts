import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignForesterToStand {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeFrom: {
      displayName: 'ActiveFrom';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    activeUntil: {
      displayName: 'ActiveUntil';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    assignedStandIds: {
      displayName: 'AssignedStandIds';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assignmentId: {
      displayName: 'AssignmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    foresterName: {
      displayName: 'ForesterName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    foresterRole: {
      displayName: 'ForesterRole';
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
    isPrimary: {
      displayName: 'IsPrimary';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Creates or updates a forester assignment linking a human forester to specific forest stands for review and approval authority.
   */
  export interface Params {
    readonly activeFrom?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly activeUntil?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly assignedStandIds: ActionParam.PrimitiveType<'string'>;

    readonly assignmentId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly foresterName: ActionParam.PrimitiveType<'string'>;

    readonly foresterRole: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPrimary?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a forester assignment linking a human forester to specific forest stands for review and approval authority.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignForesterToStand.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignForesterToStand.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a forester assignment linking a human forester to specific forest stands for review and approval authority.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [activeFrom]
 * @param {ActionParam.PrimitiveType<"timestamp">} [activeUntil]
 * @param {ActionParam.PrimitiveType<"string">} assignedStandIds
 * @param {ActionParam.PrimitiveType<"string">} assignmentId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} foresterName
 * @param {ActionParam.PrimitiveType<"string">} foresterRole
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPrimary]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignForesterToStand extends ActionDefinition<assignForesterToStand.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignForesterToStand';
    description: 'Creates or updates a forester assignment linking a human forester to specific forest stands for review and approval authority.';
    displayName: 'Assign Forester to Stand';
    modifiedEntities: {
      ForesterAssignment: {
        created: true;
        modified: false;
      };
    };
    parameters: assignForesterToStand.ParamsDefinition;
    rid: 'ri.action.assign-forester-to-stand';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-forester-to-stand';

    signatures: assignForesterToStand.Signatures;
  };
  apiName: 'assignForesterToStand';
  type: 'action';
  unsanitizedApiName: 'assign-forester-to-stand';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignForesterToStand: assignForesterToStand = {
  apiName: 'assignForesterToStand',
  type: 'action',
  unsanitizedApiName: 'assign-forester-to-stand',
  osdkMetadata: $osdkMetadata,
};
