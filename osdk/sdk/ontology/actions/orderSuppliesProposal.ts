import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace orderSuppliesProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    estimatedCostYen: {
      displayName: 'EstimatedCostYen';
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
    itemDescription: {
      displayName: 'ItemDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    orderId: {
      displayName: 'OrderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderType: {
      displayName: 'OrderType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedAt: {
      displayName: 'ProposedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    requestedByStandId: {
      displayName: 'RequestedByStandId';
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
   * Proposes procurement of seedlings, equipment, or other supplies needed for a field operation or stand maintenance. Requires human forester authorization.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedCostYen?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly itemDescription: ActionParam.PrimitiveType<'string'>;

    readonly operationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly orderId: ActionParam.PrimitiveType<'string'>;

    readonly orderType: ActionParam.PrimitiveType<'string'>;

    readonly proposedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly quantity: ActionParam.PrimitiveType<'integer'>;

    readonly requestedByStandId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Proposes procurement of seedlings, equipment, or other supplies needed for a field operation or stand maintenance. Requires human forester authorization.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: orderSuppliesProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<orderSuppliesProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Proposes procurement of seedlings, equipment, or other supplies needed for a field operation or stand maintenance. Requires human forester authorization.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} [estimatedCostYen]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} itemDescription
 * @param {ActionParam.PrimitiveType<"string">} [operationId]
 * @param {ActionParam.PrimitiveType<"string">} orderId
 * @param {ActionParam.PrimitiveType<"string">} orderType
 * @param {ActionParam.PrimitiveType<"timestamp">} [proposedAt]
 * @param {ActionParam.PrimitiveType<"integer">} quantity
 * @param {ActionParam.PrimitiveType<"string">} [requestedByStandId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface orderSuppliesProposal extends ActionDefinition<orderSuppliesProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'orderSuppliesProposal';
    description: 'Proposes procurement of seedlings, equipment, or other supplies needed for a field operation or stand maintenance. Requires human forester authorization.';
    displayName: 'Order Supplies Proposal';
    modifiedEntities: {
      SupplyOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: orderSuppliesProposal.ParamsDefinition;
    rid: 'ri.action.order-supplies-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'order-supplies-proposal';

    signatures: orderSuppliesProposal.Signatures;
  };
  apiName: 'orderSuppliesProposal';
  type: 'action';
  unsanitizedApiName: 'order-supplies-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const orderSuppliesProposal: orderSuppliesProposal = {
  apiName: 'orderSuppliesProposal',
  type: 'action',
  unsanitizedApiName: 'order-supplies-proposal',
  osdkMetadata: $osdkMetadata,
};
