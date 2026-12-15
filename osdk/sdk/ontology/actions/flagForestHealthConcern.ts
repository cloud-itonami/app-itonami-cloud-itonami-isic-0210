import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagForestHealthConcern {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedStandId: {
      displayName: 'AffectedStandId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    concernId: {
      displayName: 'ConcernId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    concernType: {
      displayName: 'ConcernType';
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
    detectedAt: {
      displayName: 'DetectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    escalatedToForester: {
      displayName: 'EscalatedToForester';
      multiplicity: false;
      nullable: true;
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
    resolutionStatus: {
      displayName: 'ResolutionStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    standId: {
      displayName: 'StandId';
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
   * Escalates a pest, disease, or wildfire risk detection. This action always escalates to human forester review and cannot be auto-resolved by the advisor.
   */
  export interface Params {
    readonly affectedStandId: ActionParam.PrimitiveType<'string'>;

    readonly concernId: ActionParam.PrimitiveType<'string'>;

    readonly concernType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly escalatedToForester?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly resolutionStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly standId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Escalates a pest, disease, or wildfire risk detection. This action always escalates to human forester review and cannot be auto-resolved by the advisor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagForestHealthConcern.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagForestHealthConcern.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Escalates a pest, disease, or wildfire risk detection. This action always escalates to human forester review and cannot be auto-resolved by the advisor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} affectedStandId
 * @param {ActionParam.PrimitiveType<"string">} concernId
 * @param {ActionParam.PrimitiveType<"string">} concernType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [detectedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} [escalatedToForester]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [resolutionStatus]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"string">} [standId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagForestHealthConcern extends ActionDefinition<flagForestHealthConcern.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagForestHealthConcern';
    description: 'Escalates a pest, disease, or wildfire risk detection. This action always escalates to human forester review and cannot be auto-resolved by the advisor.';
    displayName: 'Flag Forest Health Concern';
    modifiedEntities: {
      ForestHealthConcern: {
        created: true;
        modified: false;
      };
    };
    parameters: flagForestHealthConcern.ParamsDefinition;
    rid: 'ri.action.flag-forest-health-concern';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-forest-health-concern';

    signatures: flagForestHealthConcern.Signatures;
  };
  apiName: 'flagForestHealthConcern';
  type: 'action';
  unsanitizedApiName: 'flag-forest-health-concern';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagForestHealthConcern: flagForestHealthConcern = {
  apiName: 'flagForestHealthConcern',
  type: 'action',
  unsanitizedApiName: 'flag-forest-health-concern',
  osdkMetadata: $osdkMetadata,
};
