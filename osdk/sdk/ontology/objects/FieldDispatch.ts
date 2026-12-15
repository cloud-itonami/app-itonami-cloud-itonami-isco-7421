import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Technician } from './Technician.js';
import type { PartsOrder } from './PartsOrder.js';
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

export namespace FieldDispatch {
  export type PropertyKeys =
    | 'completedAt'
    | 'createdAt'
    | 'dispatchedAt'
    | 'dispatchId'
    | 'dispatchStatus'
    | 'egressPermitted'
    | 'estimatedTravelMinutes'
    | 'executionMode'
    | 'governanceStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly dispatchedTechnicians: Technician.ObjectSet;
    readonly requiredPartsOrders: PartsOrder.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompletedAt'
     */
    readonly completedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DispatchedAt'
     */
    readonly dispatchedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DispatchId'
     */
    readonly dispatchId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DispatchStatus'
     */
    readonly dispatchStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedTravelMinutes'
     */
    readonly estimatedTravelMinutes: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FieldDispatch, FieldDispatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FieldDispatch.Props = keyof FieldDispatch.Props,
  > = $Osdk.Instance<FieldDispatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FieldDispatch.Props = keyof FieldDispatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FieldDispatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FieldDispatch';
  primaryKeyApiName: 'dispatchId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FieldDispatch.ObjectSet;
    props: FieldDispatch.Props;
    linksType: FieldDispatch.Links;
    strictProps: FieldDispatch.StrictProps;
    requiredProps: 'dispatchId';
    apiName: 'FieldDispatch';
    description: 'A dispatch record linking a technician to a service call for on-site or remote repair work.';
    displayName: 'Field Dispatch';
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
      dispatchedTechnicians: $ObjectMetadata.Link<Technician, true>;
      requiredPartsOrders: $ObjectMetadata.Link<PartsOrder, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'dispatchId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompletedAt'
       */
      completedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispatchedAt'
       */
      dispatchedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispatchId'
       */
      dispatchId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispatchStatus'
       */
      dispatchStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedTravelMinutes'
       */
      estimatedTravelMinutes: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.FieldDispatch';
    status: 'ACTIVE';
    titleProperty: 'dispatchId';
    type: 'object';
    visibility: undefined;
  };
}

export const FieldDispatch = {
  type: 'object',
  apiName: 'FieldDispatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'dispatchId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FieldDispatch',
  },
} satisfies FieldDispatch & { internalDoNotUseMetadata: { rid: string } } as FieldDispatch;
