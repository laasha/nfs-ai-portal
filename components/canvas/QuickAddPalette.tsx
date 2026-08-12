

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Card } from '../ui/card';
import { Input } from '../ui/input';
import { Search } from '../icons';
import { AITool, Assistant, AITeammate, CustomAssistant } from '../../types';
import { getIcon } from '../icons';

type NodeSourceItem = {
  type: 'assistant' | 'tool' | 'teammate' | 'custom_assistant' | 'agent';
  item: Assistant | AITool | AITeammate | CustomAssistant;
};

interface QuickAddPaletteProps {
  x: number;
  y: number;
  language: 'ka' | 'en';
  customAssistants: CustomAssistant[];
  allAssistants: Assistant[];
  allTeammates: AITeammate[];
  allTools: (AITool | {id: string, name: string, nameEn: string})[];
  onAddNode: (item: any, type: NodeSourceItem['type']) => void;
  onClose: () => void;
}

export const QuickAddPalette: React.FC<QuickAddPaletteProps> = ({ x, y, language, customAssistants, allAssistants, allTeammates, allTools, onAddNode, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const paletteRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const text = (key: string, ka: string, en: string) => (language === 'ka' ? ka : en);

  const allItems: NodeSourceItem[] = useMemo(() => {
    return [
      ...allAssistants.map(item => ({ type: 'assistant' as const, item })),
      ...customAssistants.map(item => ({ type: 'custom_assistant' as const, item })),
      ...allTeammates.map(item => ({ type: 'teammate' as const, item })),
      ...allTools.map(item => ({ type: 'tool' as const, item: item as AITool })), // Cast to AITool for simplicity
    ];
  }, [customAssistants, allAssistants, allTeammates, allTools]);

  const filteredItems = useMemo(() => {
    const lowerQuery = searchQuery.toLowerCase();
    if (!lowerQuery) return allItems.slice(0, 10);
    
    return allItems.filter(({ item }) => {
        let name: string;
        const nameKa = (item as AITool).nameKa || (item as Assistant).name;
        const nameEn = (item as AITool).name || (item as Assistant).nameEn;

        name = language === 'ka' ? nameKa : nameEn;
        
        return name.toLowerCase().includes(lowerQuery);
    }).slice(0, 10);
  }, [searchQuery, allItems, language]);

  useEffect(() => {
      const activeElement = resultsRef.current?.querySelector(`[data-index="${activeIndex}"]`);
      activeElement?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  useEffect(() => {
    inputRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex(prev => Math.min(prev + 1, filteredItems.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex(prev => Math.max(prev - 1, 0));
      } else if (e.key === 'Enter' && filteredItems[activeIndex]) {
        e.preventDefault();
        onAddNode(filteredItems[activeIndex].item, filteredItems[activeIndex].type);
        onClose();
      }
    };
    
    const inputEl = inputRef.current;
    inputEl?.addEventListener('keydown', handleKeyDown);

    return () => {
      inputEl?.removeEventListener('keydown', handleKeyDown);
    };
  }, [filteredItems, activeIndex, onAddNode, onClose]);

  return (
    <div ref={paletteRef} style={{ top: y, left: x }} className="absolute z-50" onMouseDown={(e) => e.stopPropagation()}>
      <Card className="w-72 shadow-2xl border bg-popover">
        <div className="p-2 border-b">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              ref={inputRef}
              placeholder={text('add-node-search', 'ძიება...', 'Search to add...')}
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setActiveIndex(0);
              }}
              className="pl-10"
            />
          </div>
        </div>
        <div ref={resultsRef} className="max-h-80 overflow-y-auto p-1">
          {filteredItems.map((nodeItem, index) => {
            const { type, item } = nodeItem;
            let Icon;
            if (type === 'custom_assistant' && 'iconName' in item) {
                Icon = getIcon(item.iconName);
            } else if ('icon' in item && item.icon) {
                Icon = item.icon;
            }
            const nameKa = (item as AITool).nameKa || (item as Assistant).name;
            const nameEn = (item as AITool).name || (item as Assistant).nameEn;
            let name: string = language === 'ka' ? nameKa : nameEn;
            const isActive = index === activeIndex;

            return (
              <button
                key={`${type}-${item.id}`}
                data-index={index}
                className={`w-full flex items-center gap-3 text-left p-2 rounded-md transition-colors ${isActive ? 'bg-accent' : 'hover:bg-accent/50'}`}
                onClick={() => {
                    onAddNode(item, type);
                    onClose();
                }}
              >
                {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
                <span className="text-sm">{name}</span>
              </button>
            );
          })}
        </div>
      </Card>
    </div>
  );
};
