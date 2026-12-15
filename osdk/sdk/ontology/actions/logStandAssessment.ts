import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logStandAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignmentId: {
      displayName: 'AssignmentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    averageDiameterCm: {
      displayName: 'AverageDiameterCm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    basalAreaPerHectare: {
      displayName: 'BasalAreaPerHectare';
      multiplicity: false;
      nullable: false;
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
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    lastAssessedAt: {
      displayName: 'LastAssessedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    speciesComposition: {
      displayName: 'SpeciesComposition';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    standAgeYears: {
      displayName: 'StandAgeYears';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    standId: {
      displayName: 'StandId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    standName: {
      displayName: 'StandName';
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
   * Records new growth data, species composition, and assessment metrics for a forest stand. Creates or updates a ForestStand record with the latest inventory data.
   */
  export interface Params {
    readonly assignmentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly averageDiameterCm?: ActionParam.PrimitiveType<'double'> | null;

    readonly basalAreaPerHectare: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastAssessedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly speciesComposition: ActionParam.PrimitiveType<'string'>;

    readonly standAgeYears?: ActionParam.PrimitiveType<'integer'> | null;

    readonly standId: ActionParam.PrimitiveType<'string'>;

    readonly standName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records new growth data, species composition, and assessment metrics for a forest stand. Creates or updates a ForestStand record with the latest inventory data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logStandAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logStandAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records new growth data, species composition, and assessment metrics for a forest stand. Creates or updates a ForestStand record with the latest inventory data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assignmentId]
 * @param {ActionParam.PrimitiveType<"double">} [averageDiameterCm]
 * @param {ActionParam.PrimitiveType<"double">} basalAreaPerHectare
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAssessedAt]
 * @param {ActionParam.PrimitiveType<"string">} speciesComposition
 * @param {ActionParam.PrimitiveType<"integer">} [standAgeYears]
 * @param {ActionParam.PrimitiveType<"string">} standId
 * @param {ActionParam.PrimitiveType<"string">} standName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logStandAssessment extends ActionDefinition<logStandAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logStandAssessment';
    description: 'Records new growth data, species composition, and assessment metrics for a forest stand. Creates or updates a ForestStand record with the latest inventory data.';
    displayName: 'Log Stand Assessment';
    modifiedEntities: {
      ForestStand: {
        created: true;
        modified: false;
      };
    };
    parameters: logStandAssessment.ParamsDefinition;
    rid: 'ri.action.log-stand-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-stand-assessment';

    signatures: logStandAssessment.Signatures;
  };
  apiName: 'logStandAssessment';
  type: 'action';
  unsanitizedApiName: 'log-stand-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const logStandAssessment: logStandAssessment = {
  apiName: 'logStandAssessment',
  type: 'action',
  unsanitizedApiName: 'log-stand-assessment',
  osdkMetadata: $osdkMetadata,
};
