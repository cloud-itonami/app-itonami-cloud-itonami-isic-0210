import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ForestStand } from './ForestStand.js';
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

export namespace ForesterAssignment {
  export type PropertyKeys =
    | 'activeFrom'
    | 'activeUntil'
    | 'assignedStandIds'
    | 'assignmentId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'foresterName'
    | 'foresterRole'
    | 'governanceStatus'
    | 'isPrimary'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assignedStands: ForestStand.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActiveFrom'
     */
    readonly activeFrom: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ActiveUntil'
     */
    readonly activeUntil: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AssignedStandIds'
     */
    readonly assignedStandIds: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AssignmentId'
     */
    readonly assignmentId: $PropType['string'];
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ForesterName'
     */
    readonly foresterName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ForesterRole'
     */
    readonly foresterRole: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPrimary'
     */
    readonly isPrimary: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ForesterAssignment, ForesterAssignment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ForesterAssignment.Props = keyof ForesterAssignment.Props,
  > = $Osdk.Instance<ForesterAssignment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ForesterAssignment.Props = keyof ForesterAssignment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ForesterAssignment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ForesterAssignment';
  primaryKeyApiName: 'assignmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ForesterAssignment.ObjectSet;
    props: ForesterAssignment.Props;
    linksType: ForesterAssignment.Links;
    strictProps: ForesterAssignment.StrictProps;
    requiredProps: 'assignmentId';
    apiName: 'ForesterAssignment';
    description: 'A record linking a human forester to specific stands, operations, or concerns they are responsible for reviewing and approving.';
    displayName: 'Forester Assignment';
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
      assignedStands: $ObjectMetadata.Link<ForestStand, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'assignmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActiveFrom'
       */
      activeFrom: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ActiveUntil'
       */
      activeUntil: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssignedStandIds'
       */
      assignedStandIds: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssignmentId'
       */
      assignmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ForesterName'
       */
      foresterName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ForesterRole'
       */
      foresterRole: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPrimary'
       */
      isPrimary: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.ForesterAssignment';
    status: 'ACTIVE';
    titleProperty: 'assignmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const ForesterAssignment = {
  type: 'object',
  apiName: 'ForesterAssignment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'assignmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ForesterAssignment',
  },
} satisfies ForesterAssignment & { internalDoNotUseMetadata: { rid: string } } as ForesterAssignment;
