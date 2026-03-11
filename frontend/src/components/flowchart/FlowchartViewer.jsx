import React, { useMemo, useCallback, useRef } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { toPng } from 'html-to-image';
import { buildFlowchartElements } from './flowchartUtils';
import Button from '../ui/Button';

function ProcessStepNode({ data }) {
  const isManual = data.isManual !== false;
  return (
    <div
      className={`w-[220px] rounded-xl border-2 p-3 shadow-sm ${
        isManual
          ? 'bg-amber-50 border-amber-400'
          : 'bg-green-50 border-green-400'
      }`}
    >
      <div className="text-sm font-semibold text-gray-800 truncate">
        {data.label}
      </div>
      {data.systemUsed && (
        <div className="text-xs text-gray-500 mt-1">
          System: {data.systemUsed}
        </div>
      )}
      <div className="flex justify-end mt-1">
        <span
          className={`text-xs px-2 py-0.5 rounded-full font-medium ${
            isManual
              ? 'bg-amber-200 text-amber-800'
              : 'bg-green-200 text-green-800'
          }`}
        >
          {isManual ? 'Manual' : 'Automated'}
        </span>
      </div>
    </div>
  );
}

const nodeTypes = { processStep: ProcessStepNode };

export default function FlowchartViewer({ process }) {
  const flowRef = useRef(null);

  const { nodes: initialNodes, edges: initialEdges } = useMemo(
    () => buildFlowchartElements(process?.steps || []),
    [process?.steps]
  );

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  React.useEffect(() => {
    const { nodes: n, edges: e } = buildFlowchartElements(process?.steps || []);
    setNodes(n);
    setEdges(e);
  }, [process?.steps, setNodes, setEdges]);

  const handleExport = useCallback(async () => {
    if (!flowRef.current) return;
    try {
      const dataUrl = await toPng(flowRef.current, {
        backgroundColor: '#ffffff',
        quality: 1,
      });
      const link = document.createElement('a');
      link.download = `flowchart_${process?.name || 'process'}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Export failed:', err);
    }
  }, [process?.name]);

  if (!process?.steps?.length) {
    return (
      <div className="text-center py-10 text-gray-400">
        <p className="text-sm">No steps defined for this process.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div ref={flowRef} className="h-[500px] rounded-lg border border-gray-200 bg-white">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          proOptions={{ hideAttribution: true }}
        >
          <MiniMap
            nodeStrokeColor="#6366F1"
            nodeColor={(n) =>
              n.data?.isManual !== false ? '#FEF3C7' : '#D1FAE5'
            }
          />
          <Controls />
          <Background color="#e2e8f0" gap={16} />
        </ReactFlow>
      </div>
      <Button variant="secondary" size="sm" onClick={handleExport}>
        Export as PNG
      </Button>
    </div>
  );
}
