
import React from 'react';
import { Button } from '../ui/button';
import { Plus, Minus, Maximize } from '../icons';
import { CanvasNodeData } from '../../types';

interface ZoomControlsProps {
    viewTransform: { scale: number; pan: { x: number; y: number } };
    onViewTransformChange: React.Dispatch<React.SetStateAction<{ scale: number; pan: { x: number; y: number; }; }>>;
    nodes: CanvasNodeData[];
    canvasRef: React.RefObject<HTMLDivElement>;
}

export const ZoomControls: React.FC<ZoomControlsProps> = ({ viewTransform, onViewTransformChange, nodes, canvasRef }) => {

    const handleZoom = (direction: 'in' | 'out') => {
        const scaleFactor = 0.1;
        const newScale = viewTransform.scale * (1 + (direction === 'in' ? scaleFactor : -scaleFactor));
        const clampedScale = Math.min(Math.max(0.2, newScale), 2);
        
        if (canvasRef.current) {
            const rect = canvasRef.current.getBoundingClientRect();
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const newPan = {
                x: centerX - (centerX - viewTransform.pan.x) * (clampedScale / viewTransform.scale),
                y: centerY - (centerY - viewTransform.pan.y) * (clampedScale / viewTransform.scale),
            };
            onViewTransformChange({ scale: clampedScale, pan: newPan });
        }
    };
    
    const handleFitView = () => {
        if (nodes.length === 0 || !canvasRef.current) return;

        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
        nodes.forEach(node => {
            minX = Math.min(minX, node.position.x);
            minY = Math.min(minY, node.position.y);
            maxX = Math.max(maxX, node.position.x + 200);
            maxY = Math.max(maxY, node.position.y + 150);
        });
        
        const contentWidth = maxX - minX;
        const contentHeight = maxY - minY;
        
        if(contentWidth <= 0 || contentHeight <= 0) return;

        const { width: canvasWidth, height: canvasHeight } = canvasRef.current.getBoundingClientRect();
        
        const padding = 50;
        const scaleX = (canvasWidth - padding * 2) / contentWidth;
        const scaleY = (canvasHeight - padding * 2) / contentHeight;
        const newScale = Math.min(1, scaleX, scaleY);

        const newPanX = -minX * newScale + (canvasWidth - contentWidth * newScale) / 2;
        const newPanY = -minY * newScale + (canvasHeight - contentHeight * newScale) / 2;
        
        onViewTransformChange({ scale: newScale, pan: { x: newPanX, y: newPanY }});
    };

    return (
        <div className="absolute bottom-5 left-5 z-20 flex items-center gap-1 p-1 bg-background border rounded-lg shadow-md">
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleZoom('in')}><Plus className="h-4 w-4" /></Button>
            <span className="text-sm font-semibold text-muted-foreground w-12 text-center">{Math.round(viewTransform.scale * 100)}%</span>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleZoom('out')}><Minus className="h-4 w-4" /></Button>
            <div className="w-px h-6 bg-border mx-1"></div>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleFitView}><Maximize className="h-4 w-4" /></Button>
        </div>
    );
};
