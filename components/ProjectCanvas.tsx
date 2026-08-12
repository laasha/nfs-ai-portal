
import React, { useCallback, useRef, useState, useEffect } from 'react';
import { CanvasNodeData, CanvasConnection } from '../types';
import { CanvasNode } from './canvas/CanvasNode';
import { MousePointer } from './icons';

interface ProjectCanvasProps {
  language: 'ka' | 'en';
  nodes: CanvasNodeData[];
  connections: CanvasConnection[];
  onNodePositionChange: (nodeId: string, position: { x: number; y: number }) => void;
  onNodePositionChangeFinal: (nodeId: string, position: { x: number; y: number }) => void;
  onNodeDataChange: (nodeId: string, newData: Partial<CanvasNodeData['data']>) => void;
  onConnectionsChange: (connections: CanvasConnection[]) => void;
  onNodeActivate: (node: CanvasNodeData, prefilledPrompt?: string) => void;
  onViewNodeResult: (nodeId: string) => void;
  onDeleteNode: (nodeId: string) => void;
  runningNodeId: string | null;
  viewTransform: { scale: number; pan: { x: number; y: number } };
  onViewTransformChange: React.Dispatch<React.SetStateAction<{ scale: number; pan: { x: number; y: number; }; }>>;
  selectedNodeId: string | null;
  onSelectedNodeIdChange: (id: string | null) => void;
  onAddNode: (item: any, type: any, position: { x: number, y: number }) => void;
  onShowQuickAdd: (screenPos: {x: number, y: number}, canvasPos: {x: number, y: number}) => void;
  onShowContextMenu: (x: number, y: number, target: {type: 'canvas'} | {type: 'node', id: string}) => void;
}

export const ProjectCanvas: React.FC<ProjectCanvasProps> = ({ 
  language, 
  nodes, 
  connections,
  onNodePositionChange,
  onNodePositionChangeFinal,
  onNodeDataChange,
  onConnectionsChange,
  onNodeActivate,
  onViewNodeResult,
  onDeleteNode,
  runningNodeId,
  viewTransform,
  onViewTransformChange,
  selectedNodeId,
  onSelectedNodeIdChange,
  onAddNode,
  onShowQuickAdd,
  onShowContextMenu
}) => {
  const [newConnectionLine, setNewConnectionLine] = useState<{ start: { x: number; y: number }; end: { x: number; y: number }, fromHandle: 'output' | 'true' | 'false' } | null>(null);
  const [isPanning, setIsPanning] = useState(false);
  const isSpacePressed = useRef(false);

  const canvasRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<{[key: string]: HTMLDivElement | null}>({});

  const text = (key: string, ka: string, en: string) => (language === 'ka' ? ka : en);

  const screenToCanvasCoords = useCallback((screenX: number, screenY: number) => {
    if (!canvasRef.current) return { x: 0, y: 0 };
    const rect = canvasRef.current.getBoundingClientRect();
    const x = (screenX - rect.left - viewTransform.pan.x) / viewTransform.scale;
    const y = (screenY - rect.top - viewTransform.pan.y) / viewTransform.scale;
    return { x, y };
  }, [viewTransform]);

  // ================= PAN & ZOOM HANDLERS =================
  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const { deltaY } = e;
    const scaleFactor = 0.05;
    const newScale = viewTransform.scale * (1 - deltaY * scaleFactor);
    const clampedScale = Math.min(Math.max(0.2, newScale), 2);

    const rect = canvasRef.current!.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const newPan = {
        x: mouseX - (mouseX - viewTransform.pan.x) * (clampedScale / viewTransform.scale),
        y: mouseY - (mouseY - viewTransform.pan.y) * (clampedScale / viewTransform.scale),
    };

    onViewTransformChange({ scale: clampedScale, pan: newPan });
  }, [viewTransform, onViewTransformChange]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.buttons !== 1 && e.buttons !== 2) return; 
    
    // Deselect node if clicking on canvas background
    if (e.target === canvasRef.current) {
        onSelectedNodeIdChange(null);
    }
    
    // Pan canvas with space+click or middle mouse button
    if ((e.buttons === 1 && isSpacePressed.current) || e.buttons === 2) {
      e.preventDefault();
      setIsPanning(true);
      document.body.style.cursor = 'grabbing';
      
      const startPan = { ...viewTransform.pan };
      const startMouse = { x: e.clientX, y: e.clientY };

      const onMouseMove = (moveEvent: MouseEvent) => {
          onViewTransformChange(prev => ({
              ...prev,
              pan: {
                  x: startPan.x + (moveEvent.clientX - startMouse.x),
                  y: startPan.y + (moveEvent.clientY - startMouse.y),
              }
          }));
      };
      
      const onMouseUp = () => {
          document.body.style.cursor = '';
          setIsPanning(false);
          window.removeEventListener('mousemove', onMouseMove);
          window.removeEventListener('mouseup', onMouseUp);
      };

      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
    }
  }, [viewTransform.pan, onViewTransformChange, onSelectedNodeIdChange]);
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if(e.code === 'Space' && !e.repeat) { 
        isSpacePressed.current = true;
        if(!isPanning) document.body.style.cursor = 'grab'; 
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      if(e.code === 'Space') {
        isSpacePressed.current = false;
        if(!isPanning) document.body.style.cursor = ''; 
      }
    };
    
    const canvasEl = canvasRef.current;
    if (canvasEl) {
      canvasEl.addEventListener('wheel', handleWheel as any);
    }
    
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    
    return () => {
        if (canvasEl) {
            canvasEl.removeEventListener('wheel', handleWheel as any);
        }
        window.removeEventListener('keydown', handleKeyDown);
        window.removeEventListener('keyup', handleKeyUp);
        document.body.style.cursor = ''; // cleanup
    }
  }, [handleWheel, isPanning]);
  
  // ================= DRAG & DROP HANDLERS =================
  const handleDragOver = (e: React.DragEvent) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = "copy";
  };
  
  const handleDrop = (e: React.DragEvent) => {
      e.preventDefault();
      const droppedData = e.dataTransfer.getData('application/json');
      if (!droppedData || !canvasRef.current) return;

      const { item, type } = JSON.parse(droppedData);
      const canvasPos = screenToCanvasCoords(e.clientX, e.clientY);
      onAddNode(item, type, canvasPos);
  };
  
  // ================= INTERACTION HANDLERS =================
  const handleDoubleClick = (e: React.MouseEvent) => {
    if (e.target === canvasRef.current) {
        const canvasPos = screenToCanvasCoords(e.clientX, e.clientY);
        onShowQuickAdd({x: e.clientX, y: e.clientY}, canvasPos);
    }
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    const targetNodeId = (e.target as HTMLElement).closest('[data-node-id]')?.getAttribute('data-node-id');
    if (targetNodeId) {
        onShowContextMenu(e.clientX, e.clientY, { type: 'node', id: targetNodeId });
    } else {
        onShowContextMenu(e.clientX, e.clientY, { type: 'canvas' });
    }
  };

  // ================= CONNECTION HANDLERS =================
  const handleStartConnection = useCallback((nodeId: string, handleId: 'output' | 'true' | 'false') => {
    const nodeElement = nodeRefs.current[nodeId];
    if (!nodeElement || !canvasRef.current) return;

    const onMouseMove = (e: MouseEvent) => {
        const startNode = nodes.find(n => n.id === nodeId);
        if (!startNode) return;

        const startX = startNode.position.x + nodeElement.offsetWidth;
        let startY = startNode.position.y + nodeElement.offsetHeight / 2;

        if(startNode.type === 'condition') {
            if (handleId === 'true') startY = startNode.position.y + 26;
            else if (handleId === 'false') startY = startNode.position.y + 56;
        }

        const endPos = screenToCanvasCoords(e.clientX, e.clientY);
        
        setNewConnectionLine({ start: { x: startX, y: startY }, end: { x: endPos.x, y: endPos.y }, fromHandle: handleId });
    };

    const onMouseUp = (e: MouseEvent) => {
        const target = e.target as HTMLElement;
        const targetNodeId = target.closest('[data-node-id]')?.getAttribute('data-node-id');

        if (targetNodeId && targetNodeId !== nodeId) {
            const newConnection: CanvasConnection = { from: nodeId, to: targetNodeId, fromHandle: handleId };
            const existingSameHandleConn = connections.find(c => c.from === nodeId && c.fromHandle === handleId);
            const isSelfLoop = nodeId === targetNodeId;
            const isDuplicate = connections.some(c => c.from === newConnection.from && c.to === newConnection.to && c.fromHandle === newConnection.fromHandle);
            
            if (!isSelfLoop && !isDuplicate) {
                if (existingSameHandleConn && (newConnection.fromHandle === 'output' || newConnection.fromHandle === 'true' || newConnection.fromHandle === 'false')) {
                    // Replace existing connection from the same handle
                    onConnectionsChange([...connections.filter(c => !(c.from === nodeId && c.fromHandle === handleId)), newConnection]);
                } else {
                    onConnectionsChange([...connections, newConnection]);
                }
            }
        }
        setNewConnectionLine(null);
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

  }, [connections, onConnectionsChange, nodes, screenToCanvasCoords]);
  
  const getConnectionPath = (startPos: {x: number, y: number}, endPos: {x: number, y: number}): string => {
      const { x: startX, y: startY } = startPos;
      const { x: endX, y: endY } = endPos;
      
      const dx = Math.abs(startX - endX);
      const controlOffset = Math.max(50, dx * 0.4);

      return `M ${startX},${startY} C ${startX + controlOffset},${startY} ${endX - controlOffset},${endY} ${endX},${endY}`;
  };

  return (
    <div 
      ref={canvasRef} 
      className={`w-full h-full relative overflow-hidden bg-background ${isPanning ? 'cursor-grabbing' : 'cursor-default'}`}
      onMouseDown={handleMouseDown}
      onDoubleClick={handleDoubleClick}
      onContextMenu={handleContextMenu}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div 
          className="absolute inset-0 bg-grid" 
          style={{
              backgroundImage: 'radial-gradient(circle, hsl(var(--border)) 1px, transparent 1px)',
              backgroundSize: `${20 * viewTransform.scale}px ${20 * viewTransform.scale}px`,
              backgroundPosition: `${viewTransform.pan.x}px ${viewTransform.pan.y}px`
          }}
      />
      
      <div
        className="w-full h-full"
        style={{ transform: `translate(${viewTransform.pan.x}px, ${viewTransform.pan.y}px) scale(${viewTransform.scale})`, transformOrigin: '0 0' }}
      >
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 5, overflow: 'visible' }}>
            <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="8" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="hsl(var(--muted-foreground))" />
                </marker>
                 <marker id="arrowhead-active" markerWidth="10" markerHeight="7" refX="8" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="hsl(var(--primary))" />
                </marker>
            </defs>
            {connections.map((conn) => {
              const fromNode = nodes.find(n => n.id === conn.from);
              const toNode = nodes.find(n => n.id === conn.to);
              const fromEl = nodeRefs.current[conn.from];
              const toEl = nodeRefs.current[conn.to];
              if (!fromNode || !toNode || !fromEl || !toEl) return null;
              
              const startX = fromNode.position.x + fromEl.offsetWidth;
              let startY = fromNode.position.y + fromEl.offsetHeight / 2;
              if(fromNode.type === 'condition') {
                if (conn.fromHandle === 'true') startY = fromNode.position.y + 26;
                else if (conn.fromHandle === 'false') startY = fromNode.position.y + 56;
              }
              const endX = toNode.position.x;
              const endY = toNode.position.y + toEl.offsetHeight / 2;
              
              const isActive = (runningNodeId === conn.from && fromNode.status === 'completed');
              
              return (
                  <path 
                      key={`${conn.from}-${conn.fromHandle || 'output'}-${conn.to}`} 
                      d={getConnectionPath({ x: startX, y: startY }, { x: endX, y: endY })} 
                      stroke={isActive ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))'}
                      strokeWidth={isActive ? "2.5" : "1.5"}
                      fill="none"
                      markerEnd={isActive ? "url(#arrowhead-active)" : "url(#arrowhead)"}
                      className="transition-all"
                  />
              );
            })}
            {newConnectionLine && (
              <path 
                  d={getConnectionPath(newConnectionLine.start, newConnectionLine.end)}
                  stroke="hsl(var(--primary))" 
                  strokeWidth="2" 
                  fill="none" 
                  strokeDasharray="5,5"
              />
            )}
          </svg>

          {nodes.length === 0 && (
              <div 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-muted-foreground select-none pointer-events-none"
                style={{ transform: `translate(-50%, -50%) scale(${1 / viewTransform.scale})`}}
              >
                  <MousePointer className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <h2 className="text-xl font-semibold">{text('canvas-title', 'პროექტის ტილო', 'Project Canvas')}</h2>
                  <p>{text('canvas-desc', 'გადმოიტანეთ ინსტრუმენტები პანელიდან დასაწყებად.', 'Drag and drop tools from the toolbox to start.')}</p>
              </div>
          )}

          {nodes.map(node => (
            <CanvasNode
              key={node.id}
              node={node}
              language={language}
              onPositionChange={onNodePositionChange}
              onPositionChangeFinal={onNodePositionChangeFinal}
              onNodeDataChange={onNodeDataChange}
              onActivate={() => onNodeActivate(node)}
              onViewResult={() => onViewNodeResult(node.id)}
              onStartConnection={handleStartConnection}
              onDelete={() => onDeleteNode(node.id)}
              isRunning={runningNodeId === node.id}
              ref={el => { nodeRefs.current[node.id] = el; }}
              isSelected={selectedNodeId === node.id}
              onSelect={onSelectedNodeIdChange}
              viewScale={viewTransform.scale}
            />
          ))}
      </div>
    </div>
  );
};