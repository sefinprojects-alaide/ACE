import Dagre from 'dagre';

export function buildFlowchartElements(steps) {
  if (!steps || steps.length === 0) return { nodes: [], edges: [] };

  const g = new Dagre.graphlib.Graph().setDefaultEdgeLabel(() => ({}));
  g.setGraph({ rankdir: 'TB', nodesep: 50, ranksep: 60 });

  const nodeWidth = 220;
  const nodeHeight = 80;

  steps.forEach((step, i) => {
    g.setNode(`step-${i}`, { width: nodeWidth, height: nodeHeight });
  });

  for (let i = 0; i < steps.length - 1; i++) {
    g.setEdge(`step-${i}`, `step-${i + 1}`);
  }

  Dagre.layout(g);

  const nodes = steps.map((step, i) => {
    const nodeId = `step-${i}`;
    const pos = g.node(nodeId);
    return {
      id: nodeId,
      type: 'processStep',
      position: { x: pos.x - nodeWidth / 2, y: pos.y - nodeHeight / 2 },
      data: {
        label: step.label || `Step ${i + 1}`,
        systemUsed: step.systemUsed || '',
        isManual: step.isManual !== false,
      },
    };
  });

  const edges = [];
  for (let i = 0; i < steps.length - 1; i++) {
    edges.push({
      id: `edge-${i}-${i + 1}`,
      source: `step-${i}`,
      target: `step-${i + 1}`,
      type: 'smoothstep',
      animated: true,
      style: { stroke: '#6366F1' },
    });
  }

  return { nodes, edges };
}
