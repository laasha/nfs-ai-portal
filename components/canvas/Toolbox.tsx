

import React, { useState, useMemo } from 'react';
import { CORE_TOOLS, AI_TOOLS, SUPER_ASSISTANTS, AI_TEAMMATES, LOGIC_TOOLS, TOOLS as WEB_TOOLS, AGENTS } from '../../constants';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Search, Brain, Wrench, PlusCircle, Users, GitBranch, Package, Bot as AgentsIcon } from '../icons';
import { CustomAssistant, CanvasNodeData } from '../../types';
import { getIcon } from '../icons';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion"

interface ToolboxProps {
  language: 'ka' | 'en';
  onAddNode: (item: any, type: 'assistant' | 'tool' | 'teammate' | 'custom_assistant' | 'condition' | 'input' | 'output' | 'agent', position: { x: number, y: number }) => void;
  onOpenCreateAssistant: () => void;
  customAssistants: CustomAssistant[];
  isCollapsed: boolean;
}

export const Toolbox: React.FC<ToolboxProps> = ({ language, onOpenCreateAssistant, customAssistants, isCollapsed }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const text = (key: string, ka: string, en: string) => (language === 'ka' ? ka : en);

  const lowerQuery = searchQuery.toLowerCase();

  const handleDragStart = (e: React.DragEvent, item: any, type: CanvasNodeData['type']) => {
    const data = JSON.stringify({ item, type });
    e.dataTransfer.setData('application/json', data);
    e.dataTransfer.effectAllowed = 'copy';
  };
  
  const filteredCoreTools = useMemo(() => {
    if (!lowerQuery) return CORE_TOOLS;
    return CORE_TOOLS.filter(a =>
        a.name.toLowerCase().includes(lowerQuery) ||
        a.nameEn.toLowerCase().includes(lowerQuery) ||
        a.description.toLowerCase().includes(lowerQuery) ||
        a.descriptionEn.toLowerCase().includes(lowerQuery)
    );
  }, [lowerQuery]);

  const filteredAssistants = useMemo(() => {
    if (!lowerQuery) return SUPER_ASSISTANTS;
    return SUPER_ASSISTANTS.filter(a =>
      a.name.toLowerCase().includes(lowerQuery) ||
      a.nameEn.toLowerCase().includes(lowerQuery) ||
      a.description.toLowerCase().includes(lowerQuery) ||
      a.descriptionEn.toLowerCase().includes(lowerQuery)
    );
  }, [lowerQuery]);
  
  const filteredCustomAssistants = useMemo(() => {
    if (!lowerQuery) return customAssistants;
    return customAssistants.filter(a =>
      a.name.toLowerCase().includes(lowerQuery) ||
      a.nameEn.toLowerCase().includes(lowerQuery) ||
      a.description.toLowerCase().includes(lowerQuery) ||
      a.descriptionEn.toLowerCase().includes(lowerQuery)
    );
  }, [lowerQuery, customAssistants]);
  
  const filteredTeammates = useMemo(() => {
    if (!lowerQuery) return AI_TEAMMATES;
    return AI_TEAMMATES.filter(a =>
      a.name.toLowerCase().includes(lowerQuery) ||
      a.nameEn.toLowerCase().includes(lowerQuery) ||
      a.description.toLowerCase().includes(lowerQuery) ||
      a.descriptionEn.toLowerCase().includes(lowerQuery)
    );
  }, [lowerQuery]);

  const filteredLogicTools = useMemo(() => {
    if (!lowerQuery) return LOGIC_TOOLS;
    return LOGIC_TOOLS.filter(a =>
      a.name.toLowerCase().includes(lowerQuery) ||
      a.nameEn.toLowerCase().includes(lowerQuery) ||
      a.description.toLowerCase().includes(lowerQuery) ||
      a.descriptionEn.toLowerCase().includes(lowerQuery)
    );
  }, [lowerQuery]);
  
  const filteredWebTools = useMemo(() => {
    if (!lowerQuery) return WEB_TOOLS;
    return WEB_TOOLS.filter(a =>
      a.name.toLowerCase().includes(lowerQuery) ||
      a.nameEn.toLowerCase().includes(lowerQuery) ||
      a.description.toLowerCase().includes(lowerQuery) ||
      a.descriptionEn.toLowerCase().includes(lowerQuery)
    );
  }, [lowerQuery]);
  
  const filteredAgents = useMemo(() => {
    if (!lowerQuery) return AGENTS;
    return AGENTS.filter(a =>
      a.name.toLowerCase().includes(lowerQuery) ||
      a.nameEn.toLowerCase().includes(lowerQuery) ||
      a.description.toLowerCase().includes(lowerQuery) ||
      a.descriptionEn.toLowerCase().includes(lowerQuery)
    );
  }, [lowerQuery]);

  const groupedAndFilteredTools = useMemo(() => {
    const toolsToFilter = lowerQuery ? AI_TOOLS.filter(tool =>
        tool.name.toLowerCase().includes(lowerQuery) ||
        tool.nameKa.toLowerCase().includes(lowerQuery) ||
        tool.description.toLowerCase().includes(lowerQuery) ||
        tool.descriptionKa.toLowerCase().includes(lowerQuery) ||
        tool.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
      ) : AI_TOOLS;

    return toolsToFilter.reduce((acc, tool) => {
        const category = language === 'ka' ? tool.categoryKa : tool.category;
        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(tool);
        return acc;
    }, {} as Record<string, typeof AI_TOOLS>);
  }, [lowerQuery, language]);
  
  const renderItem = (item: any, type: CanvasNodeData['type']) => {
    let Icon;
    if (type === 'custom_assistant') {
        Icon = getIcon(item.iconName);
    } else {
        Icon = item.icon || Wrench;
    }
    const name = language === 'ka' ? (item.nameKa || item.name) : (item.nameEn || item.name);
    const description = language === 'ka' ? (item.descriptionKa || item.description) : (item.descriptionEn || item.description);

    return (
        <div 
          key={item.id} 
          className="p-3 border-b flex items-start gap-3 hover:bg-accent/50 cursor-grab"
          draggable="true"
          onDragStart={(e) => handleDragStart(e, item, type)}
        >
            <Icon className="h-5 w-5 mt-1 text-muted-foreground flex-shrink-0" />
            <div className="flex-grow">
                <p className="font-semibold text-sm">{name}</p>
                <p className="text-xs text-muted-foreground">{description.substring(0, 70)}...</p>
            </div>
        </div>
    )
  }

  if (isCollapsed) return null;

  return (
    <aside className="w-80 border-r bg-background flex flex-col h-full z-10 shrink-0">
      <div className="p-4 border-b">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">{text('toolbox', 'ინსტრუმენტები', 'Toolbox')}</h2>
        </div>
        <div className="relative mt-2">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder={text('search-items', 'ძიება...', 'Search...')} 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10" 
          />
        </div>
      </div>
      
      <div className="flex-grow overflow-y-auto">
        <Accordion type="multiple" defaultValue={['core', 'agents', 'experts', 'tools']}>
          <AccordionItem value="core">
              <AccordionTrigger className="px-4"><div className="flex items-center gap-2"><Package className="h-4 w-4" />{text('core', 'საბაზისო', 'Core')}</div></AccordionTrigger>
              <AccordionContent className="p-0">
                  {filteredCoreTools.map(tool => renderItem(tool, tool.type as 'input' | 'output'))}
              </AccordionContent>
          </AccordionItem>
          <AccordionItem value="agents">
              <AccordionTrigger className="px-4"><div className="flex items-center gap-2"><AgentsIcon className="h-4 w-4" />{text('agents', 'აგენტები', 'Agents')}</div></AccordionTrigger>
              <AccordionContent className="p-0">
                  {filteredAgents.map(agent => renderItem(agent, 'agent'))}
              </AccordionContent>
          </AccordionItem>
          <AccordionItem value="experts">
              <AccordionTrigger className="px-4"><div className="flex items-center gap-2"><Brain className="h-4 w-4" />{text('experts', 'ექსპერტები', 'Experts')}</div></AccordionTrigger>
              <AccordionContent className="p-0">
                  <Button variant="outline" className="m-2 w-[calc(100%-1rem)]" onClick={onOpenCreateAssistant}>
                      <PlusCircle className="h-4 w-4 mr-2" />
                      {text('create-assistant', 'ახალი ექსპერტის შექმნა', 'Create New Expert')}
                  </Button>
                  {filteredCustomAssistants.length > 0 && (
                      <>
                          <div className="px-4 py-2 text-xs font-semibold text-muted-foreground uppercase">{text('my-experts', 'ჩემი ექსპერტები', 'My Experts')}</div>
                          {filteredCustomAssistants.map(assistant => renderItem(assistant, 'custom_assistant'))}
                      </>
                  )}
                   <div className="px-4 py-2 text-xs font-semibold text-muted-foreground uppercase mt-2">{text('built-in-experts', 'სტანდარტული ექსპერტები', 'Built-in Experts')}</div>
                  {filteredAssistants.map(assistant => renderItem(assistant, 'assistant'))}
              </AccordionContent>
          </AccordionItem>
          <AccordionItem value="teammates">
              <AccordionTrigger className="px-4"><div className="flex items-center gap-2"><Users className="h-4 w-4" />{text('teammates', 'გუნდელები', 'Teammates')}</div></AccordionTrigger>
              <AccordionContent className="p-0">
                  {filteredTeammates.map(teammate => renderItem(teammate, 'teammate'))}
              </AccordionContent>
          </AccordionItem>
          <AccordionItem value="logic">
              <AccordionTrigger className="px-4"><div className="flex items-center gap-2"><GitBranch className="h-4 w-4" />{text('logic', 'ლოგიკა', 'Logic')}</div></AccordionTrigger>
              <AccordionContent className="p-0">
                  {filteredLogicTools.map(tool => renderItem(tool, 'condition'))}
              </AccordionContent>
          </AccordionItem>
          <AccordionItem value="web_tools">
              <AccordionTrigger className="px-4"><div className="flex items-center gap-2"><Search className="h-4 w-4" />{text('web_tools', 'ვებ-ხელსაწყოები', 'Web Tools')}</div></AccordionTrigger>
              <AccordionContent className="p-0">
                  {filteredWebTools.map(tool => renderItem(tool, 'tool'))}
              </AccordionContent>
          </AccordionItem>
          <AccordionItem value="tools">
              <AccordionTrigger className="px-4"><div className="flex items-center gap-2"><Wrench className="h-4 w-4" />{text('tools', 'ხელსაწყოები', 'Tools')}</div></AccordionTrigger>
              <AccordionContent className="p-0">
                   <Accordion type="multiple">
                      {Object.entries(groupedAndFilteredTools).map(([category, tools]) => (
                          <AccordionItem value={category} key={category} className="border-l border-r mx-4">
                              <AccordionTrigger className="px-2 text-xs">{category} ({tools.length})</AccordionTrigger>
                              <AccordionContent className="p-0">
                                  {tools.map(tool => renderItem(tool, 'tool'))}
                              </AccordionContent>
                          </AccordionItem>
                      ))}
                   </Accordion>
              </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </aside>
  );
};
