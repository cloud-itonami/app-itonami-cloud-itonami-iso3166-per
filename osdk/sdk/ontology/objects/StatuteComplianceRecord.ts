import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SupplierEntity } from './SupplierEntity.js';
import type { MarketEntryPhase } from './MarketEntryPhase.js';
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

export namespace StatuteComplianceRecord {
  export type PropertyKeys =
    | 'auditLedgerEntry'
    | 'complianceId'
    | 'complianceStatus'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'phaseId'
    | 'retrievedAt'
    | 'sourceUrl'
    | 'statuteCode'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationDate';

  export interface Links {
    readonly complianceRecords: $SingleLinkAccessor<SupplierEntity>;
    readonly requiredComplianceRecords: $SingleLinkAccessor<MarketEntryPhase>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuditLedgerEntry'
     */
    readonly auditLedgerEntry: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComplianceId'
     */
    readonly complianceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ComplianceStatus'
     */
    readonly complianceStatus: $PropType['string'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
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
     *   display name: 'PhaseId'
     */
    readonly phaseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RetrievedAt'
     */
    readonly retrievedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceUrl'
     */
    readonly sourceUrl: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatuteCode'
     */
    readonly statuteCode: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VerificationDate'
     */
    readonly verificationDate: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<StatuteComplianceRecord, StatuteComplianceRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StatuteComplianceRecord.Props = keyof StatuteComplianceRecord.Props,
  > = $Osdk.Instance<StatuteComplianceRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StatuteComplianceRecord.Props = keyof StatuteComplianceRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface StatuteComplianceRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'StatuteComplianceRecord';
  primaryKeyApiName: 'complianceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: StatuteComplianceRecord.ObjectSet;
    props: StatuteComplianceRecord.Props;
    linksType: StatuteComplianceRecord.Links;
    strictProps: StatuteComplianceRecord.StrictProps;
    requiredProps: 'complianceId';
    apiName: 'StatuteComplianceRecord';
    description: 'A compliance record linking a supplier to a specific statute or regulation, tracking verification status and audit trail.';
    displayName: 'Statute Compliance Record';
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
      complianceRecords: $ObjectMetadata.Link<SupplierEntity, false>;
      requiredComplianceRecords: $ObjectMetadata.Link<MarketEntryPhase, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'complianceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuditLedgerEntry'
       */
      auditLedgerEntry: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComplianceId'
       */
      complianceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComplianceStatus'
       */
      complianceStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'PhaseId'
       */
      phaseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RetrievedAt'
       */
      retrievedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceUrl'
       */
      sourceUrl: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatuteCode'
       */
      statuteCode: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VerificationDate'
       */
      verificationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.StatuteComplianceRecord';
    status: 'ACTIVE';
    titleProperty: 'complianceId';
    type: 'object';
    visibility: undefined;
  };
}

export const StatuteComplianceRecord = {
  type: 'object',
  apiName: 'StatuteComplianceRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'complianceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.StatuteComplianceRecord',
  },
} satisfies StatuteComplianceRecord & { internalDoNotUseMetadata: { rid: string } } as StatuteComplianceRecord;
