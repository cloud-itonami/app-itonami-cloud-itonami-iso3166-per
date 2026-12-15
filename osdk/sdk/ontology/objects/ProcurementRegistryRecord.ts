import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SupplierEntity } from './SupplierEntity.js';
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

export namespace ProcurementRegistryRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'crossBorderFlag'
    | 'egressPermitted'
    | 'entityId'
    | 'estimatedValue'
    | 'executionMode'
    | 'governanceStatus'
    | 'procurementEntity'
    | 'publicationDate'
    | 'registryId'
    | 'tenderId'
    | 'transparencyLevel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly procurementRecords: $SingleLinkAccessor<SupplierEntity>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CrossBorderFlag'
     */
    readonly crossBorderFlag: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedValue'
     */
    readonly estimatedValue: $PropType['double'] | undefined;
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
     *   display name: 'ProcurementEntity'
     */
    readonly procurementEntity: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublicationDate'
     */
    readonly publicationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistryId'
     */
    readonly registryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TenderId'
     */
    readonly tenderId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransparencyLevel'
     */
    readonly transparencyLevel: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ProcurementRegistryRecord, ProcurementRegistryRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcurementRegistryRecord.Props = keyof ProcurementRegistryRecord.Props,
  > = $Osdk.Instance<ProcurementRegistryRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcurementRegistryRecord.Props = keyof ProcurementRegistryRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProcurementRegistryRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProcurementRegistryRecord';
  primaryKeyApiName: 'registryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProcurementRegistryRecord.ObjectSet;
    props: ProcurementRegistryRecord.Props;
    linksType: ProcurementRegistryRecord.Links;
    strictProps: ProcurementRegistryRecord.StrictProps;
    requiredProps: 'registryId';
    apiName: 'ProcurementRegistryRecord';
    description: 'A record in the public procurement registry tracking supplier participation in government tenders and contracts.';
    displayName: 'Procurement Registry Record';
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
      procurementRecords: $ObjectMetadata.Link<SupplierEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'registryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CrossBorderFlag'
       */
      crossBorderFlag: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedValue'
       */
      estimatedValue: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'ProcurementEntity'
       */
      procurementEntity: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublicationDate'
       */
      publicationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistryId'
       */
      registryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TenderId'
       */
      tenderId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransparencyLevel'
       */
      transparencyLevel: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ProcurementRegistryRecord';
    status: 'ACTIVE';
    titleProperty: 'registryId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProcurementRegistryRecord = {
  type: 'object',
  apiName: 'ProcurementRegistryRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'registryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProcurementRegistryRecord',
  },
} satisfies ProcurementRegistryRecord & { internalDoNotUseMetadata: { rid: string } } as ProcurementRegistryRecord;
