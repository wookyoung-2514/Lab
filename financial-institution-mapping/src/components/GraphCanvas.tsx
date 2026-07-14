import { useMemo } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MarkerType,
  type Edge,
  type Node,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import type { FlowTag, Institution, Relationship } from '../data/types';
import { layoutInstitutions } from '../data/layout';
import InstitutionNode, { type InstitutionNodeData } from './InstitutionNode';

const nodeTypes = { institution: InstitutionNode };

interface GraphCanvasProps {
  institutions: Institution[];
  relationships: Relationship[];
  activeFlow: FlowTag | 'all';
  selectedId: string | null;
  onSelect: (institution: Institution) => void;
}

export default function GraphCanvas({
  institutions,
  relationships,
  activeFlow,
  selectedId,
  onSelect,
}: GraphCanvasProps) {
  const positions = useMemo(
    () => layoutInstitutions(institutions, relationships),
    [institutions, relationships],
  );

  const nodes: Node[] = useMemo(
    () =>
      institutions.map((institution) => {
        const pos = positions.find((p) => p.id === institution.id)!;
        const relatedToFlow =
          activeFlow === 'all' ||
          relationships.some(
            (rel) =>
              rel.flows.includes(activeFlow) && (rel.source === institution.id || rel.target === institution.id),
          );
        const data: InstitutionNodeData = {
          institution,
          dimmed: !relatedToFlow,
          selected: institution.id === selectedId,
        };
        return {
          id: institution.id,
          type: 'institution',
          position: { x: pos.x, y: pos.y },
          data,
          draggable: false,
        };
      }),
    [institutions, positions, activeFlow, relationships, selectedId],
  );

  const edges: Edge[] = useMemo(
    () =>
      relationships.map((rel) => {
        const inFlow = activeFlow === 'all' || rel.flows.includes(activeFlow);
        const isBi = rel.direction === 'bi';
        const color = isBi ? '#4c8dff' : '#3ecf8e';
        return {
          id: rel.id,
          source: rel.source,
          target: rel.target,
          label: rel.label,
          animated: false,
          style: {
            stroke: color,
            strokeWidth: inFlow ? 1.8 : 1.2,
            strokeDasharray: '4 4',
            opacity: inFlow ? 0.95 : 0.18,
          },
          labelStyle: {
            fill: inFlow ? '#e4e4e7' : '#5b5b63',
            fontSize: 11,
          },
          labelBgStyle: { fill: '#161618', fillOpacity: 0.85 },
          markerEnd: { type: MarkerType.ArrowClosed, color, width: 16, height: 16 },
          markerStart: isBi ? { type: MarkerType.ArrowClosed, color, width: 16, height: 16 } : undefined,
          zIndex: inFlow ? 1 : 0,
        };
      }),
    [relationships, activeFlow],
  );

  return (
    <div className="graph-canvas">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodeClick={(_, node) => {
          const institution = institutions.find((inst) => inst.id === node.id);
          if (institution) onSelect(institution);
        }}
        fitView
        fitViewOptions={{ padding: 0.3 }}
        minZoom={0.3}
        maxZoom={2}
        proOptions={{ hideAttribution: true }}
      >
        <Background color="#2a2a2e" gap={28} />
        <Controls showInteractive={false} position="top-right" />
      </ReactFlow>
    </div>
  );
}
