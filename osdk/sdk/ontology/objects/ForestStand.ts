import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FieldOperation } from './FieldOperation.js';
import type { ForestHealthConcern } from './ForestHealthConcern.js';
import type { ForesterAssignment } from './ForesterAssignment.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ForestStand {
  export type PropertyKeys =
    | 'assignmentId'
    | 'averageDiameterCm'
    | 'basalAreaPerHectare'
    | 'createdAt'
    | 'egressPermitted'
    | 'entryId'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastAssessedAt'
    | 'speciesComposition'
    | 'standAgeYears'
    | 'standId'
    | 'standName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditEntries: $SingleLinkAccessor<AuditLedgerEntry>;
    readonly fieldOperations: FieldOperation.ObjectSet;
    readonly foresterAssignment: $SingleLinkAccessor<ForesterAssignment>;
    readonly healthConcerns: ForestHealthConcern.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssignmentId'
     */
    readonly assignmentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AverageDiameterCm'
     */
    readonly averageDiameterCm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BasalAreaPerHectare'
     */
    readonly basalAreaPerHectare: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntryId'
     */
    readonly entryId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastAssessedAt'
     */
    readonly lastAssessedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpeciesComposition'
     */
    readonly speciesComposition: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StandAgeYears'
     */
    readonly standAgeYears: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StandId'
     */
    readonly standId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'StandName'
     */
    readonly standName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ForestStand, ForestStand.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ForestStand.Props = keyof ForestStand.Props,
  > = $Osdk.Instance<ForestStand, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ForestStand.Props = keyof ForestStand.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ForestStand extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ForestStand';
  primaryKeyApiName: 'standId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ForestStand.ObjectSet;
    props: ForestStand.Props;
    linksType: ForestStand.Links;
    strictProps: ForestStand.StrictProps;
    requiredProps: 'standId';
    apiName: 'ForestStand';
    description: 'A forest stand inventory record containing growth data, species composition, and assessment metrics logged by the silviculture advisor.';
    displayName: 'Forest Stand';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      auditEntries: $ObjectMetadata.Link<AuditLedgerEntry, false>;
      fieldOperations: $ObjectMetadata.Link<FieldOperation, true>;
      foresterAssignment: $ObjectMetadata.Link<ForesterAssignment, false>;
      healthConcerns: $ObjectMetadata.Link<ForestHealthConcern, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'standId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssignmentId'
       */
      assignmentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AverageDiameterCm'
       */
      averageDiameterCm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BasalAreaPerHectare'
       */
      basalAreaPerHectare: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntryId'
       */
      entryId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastAssessedAt'
       */
      lastAssessedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpeciesComposition'
       */
      speciesComposition: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StandAgeYears'
       */
      standAgeYears: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StandId'
       */
      standId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StandName'
       */
      standName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ForestStand';
    status: 'ACTIVE';
    titleProperty: 'standId';
    type: 'object';
    visibility: undefined;
  };
}

export const ForestStand = {
  type: 'object',
  apiName: 'ForestStand',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'standId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ForestStand',
  },
} satisfies ForestStand & { internalDoNotUseMetadata: { rid: string } } as ForestStand;
