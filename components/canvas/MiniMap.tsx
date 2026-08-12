
import React, { useState, useEffect, useRef } from 'react';
import { CanvasNodeData } from '../../types';

interface MiniMapProps {
  nodes: CanvasNodeData[];
  viewTransform: { scale: number; pan: { x: number, y: number }};
  canvasRef: React.RefObject<HTMLDivElement>;
  onViewTransformChange: React.Dispatch<React.SetStateAction<{ scale: number; pan: { x: number; y: number; }; }>>;
}

const MAP_WIDTH = 200;
const MAP_HEIGHT = 150;

export const MiniMap: React.FC<MiniMapProps> = ({ nodes, viewTransform, canvasRef, onViewTransformChange }) => {
  const [contentBounds, setContentBounds] = useState({ minX: 0, minY: 0, width: 1, height: 1 });
  const [mapScale, setMapScale] = useState(1);
  const [canvasSize, setCanvasSize] = useState({ width: 1, height: 1 });

  useEffect(() => {
    if (nodes.length === 0) {
      setContentBounds({ minX: 0, minY: 0, width: canvasSize.width, height: canvasSize.height });
      return;
    }

    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    nodes.forEach(node => {
      minX = Math.min(minX, node.position.x);
      minY = Math.min(minY, node.position.y);
      maxX = Math.max(maxX, node.position.x + 200); // Approximate node width
      maxY = Math.max(maxY, node.position.y + 150); // Approximate node height
    });
    
    // Add padding around the content
    const padding = 200;
    minX -= padding;
    minY -= padding;
    maxX += padding;
    maxY += padding;
    
    const width = Math.max(maxX - minX, canvasSize.width);
    const height = Math.max(maxY - minY, canvasSize.height);

    setContentBounds({ minX, minY, width, height });
    
    const scaleX = MAP_WIDTH / width;
    const scaleY = MAP_HEIGHT / height;
    setMapScale(Math.min(scaleX, scaleY));

  }, [nodes, canvasSize]);

  useEffect(() => {
    const canvasEl = canvasRef.current;
    if (!canvasEl) return;

    const resizeObserver = new ResizeObserver(entries => {
      for (let entry of entries) {
        setCanvasSize({ width: entry.contentRect.width, height: entry.contentRect.height });
      }
    });
    resizeObserver.observe(canvasEl);
    return () => resizeObserver.disconnect();
  }, [canvasRef]);

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const map = e.currentTarget;
    const rect = map.getBoundingClientRect();
    
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const targetWorldX = clickX / mapScale + contentBounds.minX;
    const targetWorldY = clickY / mapScale + contentBounds.minY;
    
    onViewTransformChange(prev => ({
        ...prev,
        pan: {
            x: - (targetWorldX * prev.scale) + (canvasSize.width / 2),
            y: - (targetWorldY * prev.scale) + (canvasSize.height / 2),
        }
    }));
  };
  
  const viewportWorld = {
      x: -viewTransform.pan.x / viewTransform.scale,
      y: -viewTransform.pan.y / viewTransform.scale,
      width: canvasSize.width / viewTransform.scale,
      height: canvasSize.height / viewTransform.scale,
  }

  return (
    <div 
        className="absolute bottom-5 right-5 z-20 bg-background/80 backdrop-blur-sm border rounded-md shadow-lg overflow-hidden hidden md:block"
        style={{ width: MAP_WIDTH, height: MAP_HEIGHT }}
        onMouseDown={handleMapClick}
    >
      <div className="relative w-full h-full">
        {nodes.map(node => (
          <div
            key={node.id}
            className="absolute bg-muted-foreground/50 rounded-sm"
            style={{
              left: (node.position.x - contentBounds.minX) * mapScale,
              top: (node.position.y - contentBounds.minY) * mapScale,
              width: 192 * mapScale,
              height: 72 * mapScale,
            }}
          />
        ))}
        <div
            className="absolute border-2 border-primary/80"
            style={{
                left: (viewportWorld.x - contentBounds.minX) * mapScale,
                top: (viewportWorld.y - contentBounds.minY) * mapScale,
                width: viewportWorld.width * mapScale,
                height: viewportWorld.height * mapScale,
                pointerEvents: 'none'
            }}
        />
      </div>
    </div>
  );
};
