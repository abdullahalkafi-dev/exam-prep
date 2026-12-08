'use client';

import React from 'react';
import { DbmsAbstractionLab } from './DbmsAbstractionLab';
import { DbmsLanguageArchLab } from './DbmsLanguageArchLab';
import { EmbeddedLifecycleLab } from './EmbeddedLifecycleLab';
import { ErCardinalityLab } from './ErCardinalityLab';
import { InterruptIsrLab } from './InterruptIsrLab';
import { LanManWanLab } from './LanManWanLab';
import { McBasicsArchitectureLab } from './McBasicsArchitectureLab';
import { OsiEncapsulationLab } from './OsiEncapsulationLab';
import { PhysicalDataLinkLab } from './PhysicalDataLinkLab';
import { PicMcuExplorerLab } from './PicMcuExplorerLab';
import { RelationalAlgebraLab } from './RelationalAlgebraLab';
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
    default:
      return null;
  }
}
