import { Handle, Position, type NodeProps } from '@xyflow/react';
import { COUNTRY_META } from '../data/types';
import type { Institution } from '../data/types';
import { GroupIcon } from './icons';

export interface InstitutionNodeData {
  institution: Institution;
  dimmed: boolean;
  selected: boolean;
  [key: string]: unknown;
}

export default function InstitutionNode({ data }: NodeProps & { data: InstitutionNodeData }) {
  const { institution, dimmed, selected } = data;
  const size = institution.isCenter ? 108 : 76;
  const iconSize = institution.isCenter ? 40 : 28;

  return (
    <div
      className={`institution-node${institution.isCenter ? ' institution-node--center' : ''}${
        dimmed ? ' institution-node--dimmed' : ''
      }${selected ? ' institution-node--selected' : ''}`}
    >
      <Handle type="target" position={Position.Top} style={{ opacity: 0 }} />
      <div className="institution-node__circle" style={{ width: size, height: size }}>
        <GroupIcon groupId={institution.groupId} size={iconSize} className="institution-node__icon" />
      </div>
      <div className="institution-node__label">
        <span className="institution-node__flag">{COUNTRY_META[institution.country].flag}</span>
        {institution.nameKr}
      </div>
      <Handle type="source" position={Position.Bottom} style={{ opacity: 0 }} />
    </div>
  );
}
