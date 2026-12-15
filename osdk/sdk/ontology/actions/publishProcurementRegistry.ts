import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishProcurementRegistry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crossBorderFlag: {
      displayName: 'CrossBorderFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    estimatedValue: {
      displayName: 'EstimatedValue';
      multiplicity: false;
      nullable: false;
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
    procurementEntity: {
      displayName: 'ProcurementEntity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationDate: {
      displayName: 'PublicationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    registryId: {
      displayName: 'RegistryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tenderId: {
      displayName: 'TenderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transparencyLevel: {
      displayName: 'TransparencyLevel';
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
   * Publish a new procurement registry record for a government tender with transparency classification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crossBorderFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly estimatedValue: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly procurementEntity: ActionParam.PrimitiveType<'string'>;

    readonly publicationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly registryId: ActionParam.PrimitiveType<'string'>;

    readonly tenderId: ActionParam.PrimitiveType<'string'>;

    readonly transparencyLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publish a new procurement registry record for a government tender with transparency classification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishProcurementRegistry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishProcurementRegistry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publish a new procurement registry record for a government tender with transparency classification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [crossBorderFlag]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"double">} estimatedValue
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} procurementEntity
 * @param {ActionParam.PrimitiveType<"timestamp">} [publicationDate]
 * @param {ActionParam.PrimitiveType<"string">} registryId
 * @param {ActionParam.PrimitiveType<"string">} tenderId
 * @param {ActionParam.PrimitiveType<"string">} [transparencyLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishProcurementRegistry extends ActionDefinition<publishProcurementRegistry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishProcurementRegistry';
    description: 'Publish a new procurement registry record for a government tender with transparency classification.';
    displayName: 'Publish Procurement Registry Record';
    modifiedEntities: {
      ProcurementRegistryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: publishProcurementRegistry.ParamsDefinition;
    rid: 'ri.action.publish-procurement-registry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-procurement-registry';

    signatures: publishProcurementRegistry.Signatures;
  };
  apiName: 'publishProcurementRegistry';
  type: 'action';
  unsanitizedApiName: 'publish-procurement-registry';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishProcurementRegistry: publishProcurementRegistry = {
  apiName: 'publishProcurementRegistry',
  type: 'action',
  unsanitizedApiName: 'publish-procurement-registry',
  osdkMetadata: $osdkMetadata,
};
