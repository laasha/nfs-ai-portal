

import React, { useState, useEffect, useRef, forwardRef } from 'react';
import { CanvasNodeData } from '../../types';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Wrench, CheckCircle, Clock, AlertTriangle, RefreshCw, Eye, MinusCircle, Type, FileCheck2, Trash2, Bot, getIcon } from '../icons';
import { Textarea } from '../ui/textarea';

interface CanvasNodeProps {
  node: CanvasNodeData;
  language: 'ka' | 'en';
  onPositionChange: (nodeId: string, newPosition: { x: number; y: number }) => void;
  onPositionChangeFinal: (nodeId: string, newPosition: { x: number; y: number }) => void;
  onNodeDataChange: (nodeId: string, newData: Partial<CanvasNodeData['data']>) => void;
  onActivate: () => void;
  onViewResult: () => void;
  onStartConnection: (nodeId: string, handleId: 'output' | 'true' | 'false') => void;
  onDelete: () => void;
  isRunning: boolean;
  isSelected: boolean;
  onSelect: (nodeId: string | null) => void;
  viewScale: number;
}

const statusConfig = {
    pending: { Icon: Clock, className: 'text-yellow-500' },
    completed: { Icon: CheckCircle, className: 'text-green-500' },
    error: { Icon: AlertTriangle, className: 'text-red-500' },
    processing: { Icon: RefreshCw, className: 'text-blue-500 animate-spin' },
    skipped: { Icon: MinusCircle, className: 'text-muted-foreground' }
}

export const CanvasNode = forwardRef<HTMLDivElement, CanvasNodeProps>(({ 
    node, language, onPositionChange, onPositionChangeFinal, onNodeDataChange, onActivate, onViewResult, 
    onStartConnection, onDelete, isRunning, isSelected, onSelect, viewScale 
}, ref) => {
  
  const dragStartRef = useRef<{ startX: number, startY: number, nodeX: number, nodeY: number } | null>(null);
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    // Prevent drag from starting on handles, buttons, or textareas
    if ((e.target as HTMLElement).closest('[data-handle]') || (e.target as HTMLElement).closest('button') || (e.target as HTMLElement).closest('textarea')) {
        return;
    }
    if (e.button !== 0) return; // Only allow left-click drags
    
    onSelect(node.id);
    
    document.body.style.cursor = 'grabbing';
    dragStartRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        nodeX: node.position.x,
        nodeY: node.position.y,
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (!dragStartRef.current) return;
      const dx = (event.clientX - dragStartRef.current.startX) / viewScale;
      const dy = (event.clientY - dragStartRef.current.startY) / viewScale;
      onPositionChange(node.id, {
        x: dragStartRef.current.nodeX + dx,
        y: dragStartRef.current.nodeY + dy,
      });
    };

    const handleMouseUp = (event: MouseEvent) => {
      document.body.style.cursor = '';
      if(dragStartRef.current) {
        const dx = (event.clientX - dragStartRef.current.startX) / viewScale;
        const dy = (event.clientY - dragStartRef.current.startY) / viewScale;
        const finalPosition = {
          x: dragStartRef.current.nodeX + dx,
          y: dragStartRef.current.nodeY + dy,
        };
        onPositionChangeFinal(node.id, finalPosition);
      }
      
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      dragStartRef.current = null;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    e.stopPropagation();
  };
  
  const handleContextMenu = (e: React.MouseEvent) => {
      e.stopPropagation();
  }

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (node.type === 'input') {
        textAreaRef.current?.focus();
    } else if (node.type === 'assistant' || node.type === 'teammate' || node.type === 'custom_assistant' || node.type === 'agent') {
        onActivate();
    }
  };
  
  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onNodeDataChange(node.id, { content: e.target.value });
  };
  
  const getRenderableIcon = () => {
    switch(node.type) {
      case 'input':
        return Type;
      case 'output':
        return FileCheck2;
      case 'custom_assistant':
        return getIcon(node.data.iconName);
      case 'tool':
        return node.data.icon || Wrench;
      default: // 'assistant', 'teammate', 'condition', 'agent'
        return node.data.icon;
    }
  };

  const Icon = getRenderableIcon();
  const name = language === 'ka' ? (node.data.nameKa || node.data.name) : (node.data.nameEn || node.data.name);
  const status = node.status !== 'neutral' ? statusConfig[node.status] : null;
  const isInteractive = ['assistant', 'custom_assistant', 'teammate', 'tool', 'agent'].includes(node.type);
  
  const cardClassName = `hover:shadow-lg transition-all relative rounded-lg border-2 bg-card ${isSelected ? 'border-primary shadow-lg' : 'border-border'}`;

  if (node.type === 'input') {
    return (
      <div
        ref={ref}
        className="absolute w-64 group cursor-grab"
        style={{ left: node.position.x, top: node.position.y }}
        onMouseDown={handleMouseDown}
        onDoubleClick={handleDoubleClick}
        onContextMenu={handleContextMenu}
        data-node-id={node.id}
      >
        <div 
          data-handle="output"
          onMouseDown={(e) => {e.stopPropagation(); onStartConnection(node.id, 'output')}}
          className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-background border-2 border-muted-foreground hover:border-primary transition-colors cursor-crosshair z-20"
        ></div>
        <Card className={`${cardClassName} ${isSelected ? 'border-primary' : 'border-green-500/50'}`}>
           {status && <div className="absolute top-1 right-1 bg-background rounded-full p-0.5"><status.Icon className={`h-4 w-4 ${status.className}`} /></div>}
            <CardHeader className="p-3">
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-green-500/10 rounded-md">{Icon && <Icon className="h-5 w-5 text-green-600" />}</div>
                    <CardTitle className="text-sm leading-tight flex-grow">{name}</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="p-3 pt-0">
                <Textarea ref={textAreaRef} value={node.data.content || ''} onChange={handleContentChange} placeholder={language === 'ka' ? 'შეიყვანეთ ტექსტი...' : 'Enter text...'} rows={3} />
            </CardContent>
        </Card>
      </div>
    );
  }
  
  if (node.type === 'output') {
    return (
      <div ref={ref} className="absolute w-64 group cursor-grab" style={{ left: node.position.x, top: node.position.y }} onMouseDown={handleMouseDown} onDoubleClick={handleDoubleClick} onContextMenu={handleContextMenu} data-node-id={node.id}>
        <div data-handle="input" className="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-background border-2 border-muted-foreground hover:border-primary transition-colors cursor-crosshair z-20"></div>
        <Card className={`${cardClassName} ${isSelected ? 'border-primary' : 'border-purple-500/50'}`}>
           {status && <div className="absolute top-1 right-1 bg-background rounded-full p-0.5"><status.Icon className={`h-4 w-4 ${status.className}`} /></div>}
            <CardHeader className="p-3">
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-purple-500/10 rounded-md">{Icon && <Icon className="h-5 w-5 text-purple-600" />}</div>
                    <CardTitle className="text-sm leading-tight flex-grow">{name}</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="p-3 pt-0">
                <div className="text-sm text-foreground whitespace-pre-wrap h-24 overflow-y-auto bg-muted/50 p-2 rounded-md custom-scrollbar">
                    {node.data.content || <span className="text-muted-foreground">{language === 'ka' ? 'შედეგი...' : 'Output...'}</span>}
                </div>
            </CardContent>
        </Card>
      </div>
    );
  }

  if (node.type === 'condition') {
    return (
        <div ref={ref} className="absolute w-48 group cursor-grab" style={{ left: node.position.x, top: node.position.y }} onMouseDown={handleMouseDown} onDoubleClick={handleDoubleClick} onContextMenu={handleContextMenu} data-node-id={node.id}>
          <div data-handle="input" className="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-background border-2 border-muted-foreground hover:border-primary transition-colors cursor-crosshair z-20"></div>
          <div className="absolute right-0 top-[18px] flex items-center">
              <span className="text-xs text-muted-foreground mr-1">True</span>
              <div data-handle="true" onMouseDown={(e) => {e.stopPropagation(); onStartConnection(node.id, 'true')}} className="w-4 h-4 -mr-2 rounded-full bg-background border-2 border-muted-foreground hover:border-primary transition-colors cursor-crosshair z-20"></div>
          </div>
          <div className="absolute right-0 top-[48px] flex items-center">
              <span className="text-xs text-muted-foreground mr-1">False</span>
              <div data-handle="false" onMouseDown={(e) => {e.stopPropagation(); onStartConnection(node.id, 'false')}} className="w-4 h-4 -mr-2 rounded-full bg-background border-2 border-muted-foreground hover:border-primary transition-colors cursor-crosshair z-20"></div>
          </div>
          <Card className={`${cardClassName} ${isSelected ? 'border-primary' : 'border-yellow-500/50'} h-[82px]`}>
            {status && <div className="absolute top-1 right-1 bg-background rounded-full p-0.5"><status.Icon className={`h-4 w-4 ${status.className}`} /></div>}
            <CardHeader className="p-2 text-center">
                <div className="flex items-center gap-2 justify-center">
                    {Icon && <Icon className="h-4 w-4 text-yellow-600" />}
                    <CardTitle className="text-sm leading-tight">{name}</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="p-2 pt-0 text-center">
                <p className="text-xs text-muted-foreground truncate">{language === 'ka' ? 'შეიცავს:' : 'Contains:'} <span className="font-mono bg-muted px-1 rounded">{node.data.condition?.keyword || '...'}</span></p>
            </CardContent>
          </Card>
        </div>
      );
  }
  
  if (node.type === 'agent') {
    return (
      <div
        ref={ref}
        className={`absolute w-64 group cursor-grab ${node.status === 'skipped' ? 'opacity-50' : ''}`}
        style={{ left: node.position.x, top: node.position.y, animation: isRunning ? 'glow 2s infinite ease-in-out' : 'none' }}
        onMouseDown={handleMouseDown}
        onDoubleClick={handleDoubleClick}
        onContextMenu={handleContextMenu}
        data-node-id={node.id}
      >
        <div data-handle="input" className="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-background border-2 border-muted-foreground hover:border-primary transition-colors cursor-crosshair z-20"></div>
        <div data-handle="output" onMouseDown={(e) => {e.stopPropagation(); onStartConnection(node.id, 'output')}} className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-background border-2 border-muted-foreground hover:border-primary transition-colors cursor-crosshair z-20"></div>
        
        <Card className={`${cardClassName} border-indigo-500/50`}>
            {status && <div className="absolute top-1 right-1 bg-background rounded-full p-0.5"><status.Icon className={`h-4 w-4 ${status.className}`} /></div>}
            {node.status === 'completed' && node.output && (
                <Button variant="ghost" size="icon" className="absolute top-0.5 right-0.5 h-7 w-7 text-muted-foreground hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity" title={language === 'ka' ? 'შედეგის ნახვა' : 'View Result'} onClick={(e) => { e.stopPropagation(); onViewResult(); }}>
                    <Eye className="h-4 w-4" />
                </Button>
            )}
            <CardHeader className="p-3 cursor-pointer" onClick={onActivate}>
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-indigo-500/10 rounded-md">
                        {Icon && <Icon className="h-5 w-5 text-indigo-600" />}
                    </div>
                    <CardTitle className="text-sm leading-tight flex-grow">{name}</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="p-3 pt-0">
              <p className="text-xs font-semibold text-muted-foreground mb-1">{language === 'ka' ? 'ფიქრები...' : 'Thoughts...'}</p>
              <div className="text-sm text-foreground whitespace-pre-wrap h-16 overflow-y-auto bg-muted/50 p-2 rounded-md custom-scrollbar">
                  {node.data.agentState?.thought || <span className="text-muted-foreground">{node.data.agentState?.status === 'awaiting_input' ? '🤔 ' + node.data.agentState.question : '...'}</span>}
              </div>
            </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`absolute w-48 group cursor-grab ${node.status === 'skipped' ? 'opacity-50' : ''}`}
      style={{ left: node.position.x, top: node.position.y, animation: isRunning ? 'glow 2s infinite ease-in-out' : 'none' }}
      onMouseDown={handleMouseDown}
      onDoubleClick={handleDoubleClick}
      onContextMenu={handleContextMenu}
      data-node-id={node.id}
    >
        <div data-handle="input" className="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-background border-2 border-muted-foreground hover:border-primary transition-colors cursor-crosshair z-20"></div>
        <div data-handle="output" onMouseDown={(e) => {e.stopPropagation(); onStartConnection(node.id, 'output')}} className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-background border-2 border-muted-foreground hover:border-primary transition-colors cursor-crosshair z-20"></div>
        
        <Card className={cardClassName}>
            {status && <div className="absolute top-1 right-1 bg-background rounded-full p-0.5"><status.Icon className={`h-4 w-4 ${status.className}`} /></div>}
            {node.status === 'completed' && node.output && (
                <Button variant="ghost" size="icon" className="absolute top-0.5 right-0.5 h-7 w-7 text-muted-foreground hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity" title={language === 'ka' ? 'შედეგის ნახვა' : 'View Result'} onClick={(e) => { e.stopPropagation(); onViewResult(); }}>
                    <Eye className="h-4 w-4" />
                </Button>
            )}
            <CardHeader className={`p-3 ${isInteractive ? 'cursor-pointer' : ''}`} onClick={isInteractive ? onActivate : undefined}>
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-primary/10 rounded-md">
                        {Icon && <Icon className="h-5 w-5 text-primary" />}
                    </div>
                    <CardTitle className="text-sm leading-tight flex-grow">{name}</CardTitle>
                </div>
            </CardHeader>
        </Card>
    </div>
  );
});
