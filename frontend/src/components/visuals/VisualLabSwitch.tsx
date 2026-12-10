'use client';

import React from 'react';
import { DbmsAbstractionLab } from './DbmsAbstractionLab';
import { DbmsLanguageArchLab } from './DbmsLanguageArchLab';
import { EmbeddedLifecycleLab } from './EmbeddedLifecycleLab';
import { ErCardinalityLab } from './ErCardinalityLab';
import { ImDelegationDecisionLab } from './ImDelegationDecisionLab';
import { ImHrmLeadershipLab } from './ImHrmLeadershipLab';
import { ImOrgManagementLab } from './ImOrgManagementLab';
import { ImPlanSupplyLab } from './ImPlanSupplyLab';
import { ImProdQualityLab } from './ImProdQualityLab';
import { InterruptIsrLab } from './InterruptIsrLab';
import { LanManWanLab } from './LanManWanLab';
import { McBasicsArchitectureLab } from './McBasicsArchitectureLab';
import { OsiEncapsulationLab } from './OsiEncapsulationLab';
import { PhysicalDataLinkLab } from './PhysicalDataLinkLab';
import { PicMcuExplorerLab } from './PicMcuExplorerLab';
import { RelationalAlgebraLab } from './RelationalAlgebraLab';
import { SensorIotLab } from './SensorIotLab';
import { SqlPlaygroundLab } from './SqlPlaygroundLab';
import { TcpIpProtocolLab } from './TcpIpProtocolLab';
import { TimerCounterLab } from './TimerCounterLab';
import { TopologyFaultLab } from './TopologyFaultLab';

export function VisualLabSwitch({ visualKey }: { visualKey?: string }) {
  switch (visualKey) {
    case 'lan-man-wan':
      return <LanManWanLab />;
    case 'topology-lab':
      return <TopologyFaultLab />;
    case 'osi-lab':
      return <OsiEncapsulationLab />;
    case 'tcpip-lab':
      return <TcpIpProtocolLab />;
    case 'physical-datalink-lab':
      return <PhysicalDataLinkLab />;
    case 'dbms-abstraction-lab':
      return <DbmsAbstractionLab />;
    case 'dbms-language-arch-lab':
      return <DbmsLanguageArchLab />;
    case 'er-cardinality-lab':
      return <ErCardinalityLab />;
    case 'relational-algebra-lab':
      return <RelationalAlgebraLab />;
    case 'sql-playground-lab':
      return <SqlPlaygroundLab />;
    case 'mc-basics-lab':
      return <McBasicsArchitectureLab />;
    case 'pic-mcu-lab':
      return <PicMcuExplorerLab />;
    case 'embedded-lifecycle-lab':
      return <EmbeddedLifecycleLab />;
    case 'timer-counter-lab':
      return <TimerCounterLab />;
    case 'interrupt-isr-lab':
      return <InterruptIsrLab />;
    case 'im-org-lab':
      return <ImOrgManagementLab chapter={1} />;
    case 'im-mgmt-lab':
      return <ImOrgManagementLab chapter={2} />;
    case 'im-production-lab':
      return <ImProdQualityLab chapter={3} />;
    case 'im-productivity-lab':
      return <ImProdQualityLab chapter={4} />;
    case 'im-planning-lab':
      return <ImPlanSupplyLab chapter={5} />;
    case 'im-supply-chain-lab':
      return <ImPlanSupplyLab chapter={6} />;
    case 'im-hrm-lab':
      return <ImHrmLeadershipLab chapter={7} />;
    case 'im-motivation-lab':
      return <ImHrmLeadershipLab chapter={8} />;
    case 'im-delegation-lab':
      return <ImDelegationDecisionLab chapter={9} />;
    case 'im-decision-lab':
      return <ImDelegationDecisionLab chapter={10} />;
    case 'iot-architecture-lab':
      return <SensorIotLab chapter={1} />;
    case 'iot-sensor-lab':
      return <SensorIotLab chapter={2} />;
    case 'rpi-arduino-lab':
      return <SensorIotLab chapter={3} />;
    case 'iiot-factory-lab':
      return <SensorIotLab chapter={4} />;
    case 'smart-agri-lab':
      return <SensorIotLab chapter={5} />;
    default:
      return null;
  }
}
