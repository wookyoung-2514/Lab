import { forceSimulation, forceLink, forceManyBody, forceCollide, forceRadial, forceX, forceY } from 'd3-force';
import type { Institution, Relationship } from './types';

export interface LayoutPosition {
  id: string;
  x: number;
  y: number;
}

interface SimNode {
  id: string;
  x: number;
  y: number;
  fx?: number;
  fy?: number;
}

export function layoutInstitutions(institutions: Institution[], relationships: Relationship[]): LayoutPosition[] {
  const center = institutions.find((inst) => inst.isCenter);

  const nodes: SimNode[] = institutions.map((inst, i) => {
    const angle = (2 * Math.PI * i) / institutions.length;
    const seedRadius = inst.isCenter ? 0 : inst.isCore ? 260 : 460;
    return {
      id: inst.id,
      x: Math.cos(angle) * seedRadius,
      y: Math.sin(angle) * seedRadius,
    };
  });

  const links = relationships.map((rel) => ({ source: rel.source, target: rel.target }));

  const simulation = forceSimulation(nodes)
    .force(
      'link',
      forceLink(links)
        .id((d) => (d as SimNode).id)
        .distance((l) => {
          const s = l.source as unknown as SimNode;
          const t = l.target as unknown as SimNode;
          const involvesCenter = center && (s.id === center.id || t.id === center.id);
          return involvesCenter ? 260 : 200;
        })
        .strength(0.9),
    )
    .force('charge', forceManyBody().strength(-900))
    .force('collide', forceCollide().radius(110))
    .force('radial', forceRadial(320).strength((d) => ((d as SimNode).id === center?.id ? 1 : 0.05)))
    .force('x', forceX(0).strength(0.02))
    .force('y', forceY(0).strength(0.02))
    .stop();

  if (center) {
    const centerNode = nodes.find((n) => n.id === center.id);
    if (centerNode) {
      centerNode.fx = 0;
      centerNode.fy = 0;
    }
  }

  simulation.tick(400);

  return nodes.map((n) => ({ id: n.id, x: n.x, y: n.y }));
}
