

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { AppConfig, AssistantResult, CanvasNodeData, CanvasConnection, CustomAssistant, Assistant, AITeammate, ConditionData, CanvasTemplate, AgentState, Source } from './types';
import { Header } from './components/sections/Header';
import { AssistantModal } from './components/AssistantModal';
import { ProjectCanvas } from './components/ProjectCanvas';
import { MiniMap } from './components/canvas/MiniMap';
import { Toolbox } from './components/canvas/Toolbox';
import { Dialog, DialogContent } from './components/ui/dialog';
import { useToast } from './hooks/use-toast';
import { AssistantResultDisplay } from './components/AssistantResultDisplay';
import { CreateAssistantModal } from './components/CreateAssistantModal';
import { SUPER_ASSISTANTS, CORE_TOOLS, AI_TEAMMATES, AI_TOOLS, TOOLS, AGENTS } from './constants';
import { useHistoryState } from './hooks/useHistoryState';
import { ProjectsModal } from './components/ProjectsModal';
import { TEMPLATES } from './templates';
import { InspectorPanel } from './components/canvas/InspectorPanel';
import { ZoomControls } from './components/canvas/ZoomControls';
import { PanelLeftClose, PanelRightClose, PlusCircle, Maximize, Eye, Trash2, Copy } from './components/icons';
import { Button } from './components/ui/button';
import { QuickAddPalette } from './components/canvas/QuickAddPalette';
import { ContextMenu } from './components/canvas/ContextMenu';
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";

interface SelectedAssistantInfo {
    assistant: Assistant | AITeammate | CustomAssistant;
    nodeId?: string;
    prefilledPrompt?: string;
}

interface QuickAddPaletteState {
    x: number;
    y: number;
    canvasPos: { x: number; y: number };
}

interface ContextMenuAction {
    label: string;
    action: () => void;
    icon: React.FC<any>;
    isDestructive?: boolean;
}
  
interface ContextMenuState {
    x: number;
    y: number;
    actions: ContextMenuAction[];
}


const App = () => {
  // ==================== STATE MANAGEMENT ====================
  const [config, setConfig] = useState<AppConfig>(() => {
    try {
      const savedConfig = localStorage.getItem('nfs-ai-portal-config');
      return savedConfig ? JSON.parse(savedConfig) : {
        theme: 'light',
        language: 'ka',
        user: null
      };
    } catch (error) {
      return {
        theme: 'light',
        language: 'ka',
        user: null
      };
    }
  });

  const [selectedAssistantInfo, setSelectedAssistantInfo] = useState<SelectedAssistantInfo | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [history, setHistory] = useState<AssistantResult[]>([]);
  
  // Canvas State with Undo/Redo
  const { 
    state: canvasState, 
    setState: setCanvasState, 
    undo: undoCanvas, 
    redo: redoCanvas, 
    canUndo: canUndoCanvas, 
    canRedo: canRedoCanvas,
    setStateWithoutHistory: setCanvasStateWithoutHistory,
    resetHistory: resetCanvasHistory
  } = useHistoryState({
      nodes: [] as CanvasNodeData[],
      connections: [] as CanvasConnection[]
  });
  const { nodes, connections } = canvasState;

  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [viewTransform, setViewTransform] = useState({ scale: 1, pan: { x: 0, y: 0 } });
  const [isToolboxCollapsed, setIsToolboxCollapsed] = useState(false);
  const [isInspectorCollapsed, setIsInspectorCollapsed] = useState(true);

  const [viewingNodeResult, setViewingNodeResult] = useState<AssistantResult | null>(null);
  const [isCreateAssistantModalOpen, setIsCreateAssistantModalOpen] = useState(false);
  const [customAssistants, setCustomAssistants] = useState<CustomAssistant[]>([]);
  const [isProjectsModalOpen, setIsProjectsModalOpen] = useState(false);
  const [currentProjectName, setCurrentProjectName] = useState<string | null>(null);
  
  // Workflow State
  const [runningNodeId, setRunningNodeId] = useState<string | null>(null);

  // Advanced UI State
  const [quickAddPalette, setQuickAddPalette] = useState<QuickAddPaletteState | null>(null);
  const [contextMenu, setContextMenu] = useState<ContextMenuState | null>(null);


  const { toast } = useToast();
  const text = (key: string, ka: string, en: string) => (config.language === 'ka' ? ka : en);

  const canvasContainerRef = useRef<HTMLDivElement>(null);

  const selectedNode = useMemo(() => {
    if (!selectedNodeId) return null;
    return nodes.find(n => n.id === selectedNodeId) || null;
  }, [selectedNodeId, nodes]);

  useEffect(() => {
    if (selectedNodeId && isInspectorCollapsed) {
        setIsInspectorCollapsed(false);
    }
    if (!selectedNodeId && !isInspectorCollapsed) {
        setIsInspectorCollapsed(true);
    }
  }, [selectedNodeId]);

  // ==================== DATA PERSISTENCE ====================
  useEffect(() => {
    localStorage.setItem('nfs-ai-portal-config', JSON.stringify(config));
    document.documentElement.classList.toggle('dark', config.theme === 'dark');
  }, [config]);
  
  const getCustomAssistantsKey = () => `custom-assistants-${config.user?.id || 'guest'}`;

  useEffect(() => {
      try {
          const saved = localStorage.getItem(getCustomAssistantsKey());
          setCustomAssistants(saved ? JSON.parse(saved) : []);
      } catch (e) {
          console.error("Failed to load custom assistants:", e);
          setCustomAssistants([]);
      }
  }, [config.user]);

  const getProjectsKey = () => `canvas-projects-${config.user?.id || 'guest'}`;

  const getSavedProjects = (): Record<string, { nodes: CanvasNodeData[], connections: CanvasConnection[] }> => {
    try {
        return JSON.parse(localStorage.getItem(getProjectsKey()) || '{}');
    } catch {
        return {};
    }
  };
  
  const getSavedProjectNames = (): string[] => {
      return Object.keys(getSavedProjects());
  };
  
  const handleNewProject = () => {
    resetCanvasHistory({ nodes: [], connections: [] });
    setCurrentProjectName(null);
    setIsProjectsModalOpen(false);
    toast({ title: text('new-project-created', 'ახალი პროექტი შეიქმნა', 'New Project Created') });
  };
  
  const handleLoadProject = (projectName: string) => {
    const projects = getSavedProjects();
    if (projects[projectName]) {
      const { nodes, connections } = projects[projectName];
      resetCanvasHistory({ nodes: nodes || [], connections: connections || [] });
      setCurrentProjectName(projectName);
      setIsProjectsModalOpen(false);
      toast({ title: text('project-loaded', 'პროექტი ჩაიტვირთა', 'Project Loaded'), description: `"${projectName}"` });
    } else {
      toast({ title: text('not-found', 'ვერ მოიძებნა', 'Not Found'), description: `"${projectName}"`, variant: "destructive" });
    }
  };

  const handleSaveProject = (projectName: string) => {
    if (!projectName) {
      toast({ title: text('error', 'შეცდომა', 'Error'), description: text('name-required', 'პროექტის სახელი აუცილებელია.', 'Project name cannot be empty.'), variant: "destructive" });
      return;
    }
    const projects = getSavedProjects();
    projects[projectName] = { nodes, connections };
    localStorage.setItem(getProjectsKey(), JSON.stringify(projects));
    setCurrentProjectName(projectName);
    toast({ title: text('project-saved', 'პროექტი შეინახა', 'Project Saved'), description: `"${projectName}"` });
  };
  
  const handleDeleteProject = (projectName: string) => {
    const projects = getSavedProjects();
    delete projects[projectName];
    localStorage.setItem(getProjectsKey(), JSON.stringify(projects));
    if (currentProjectName === projectName) {
      setCurrentProjectName(null);
      resetCanvasHistory({ nodes: [], connections: [] });
    }
    toast({ title: text('project-deleted', 'პროექტი წაიშალა', 'Project Deleted'), description: `"${projectName}"` });
  };

  const handleRenameProject = (oldName: string, newName: string) => {
    const projects = getSavedProjects();
    if (projects[newName]) {
        toast({ title: text('error', 'შეცდომა', 'Error'), description: text('name-exists', 'პროექტი ამ სახელით უკვე არსებობს.', 'A project with this name already exists.'), variant: "destructive"});
        return;
    }
    projects[newName] = projects[oldName];
    delete projects[oldName];
    localStorage.setItem(getProjectsKey(), JSON.stringify(projects));

    if (currentProjectName === oldName) {
        setCurrentProjectName(newName);
    }
    toast({ title: text('project-renamed', 'პროექტს სახელი შეეცვალა', 'Project Renamed'), description: `"${oldName}" -> "${newName}"`});
  };

  useEffect(() => {
    resetCanvasHistory({ nodes: [], connections: [] });
    setCurrentProjectName(null);
  }, [config.user, resetCanvasHistory]);

  const handleLoadTemplate = (template: CanvasTemplate) => {
    const nodeMapping: Record<number, string> = {};

    const newNodes: CanvasNodeData[] = template.nodes.map((nodeTemplate, index) => {
      const newNodeId = `${nodeTemplate.type}-${nodeTemplate.data.id}-${Date.now()}-${index}`;
      nodeMapping[index] = newNodeId;

      let finalData = { ...nodeTemplate.data };
      if (nodeTemplate.type === 'input' || nodeTemplate.type === 'output') {
          finalData = { ...CORE_TOOLS.find(t => t.id === nodeTemplate.data.id)!, ...nodeTemplate.data };
      } else if (nodeTemplate.type === 'assistant') {
          finalData = { ...SUPER_ASSISTANTS.find(a => a.id === nodeTemplate.data.id)!, ...nodeTemplate.data };
      }

      return {
        ...nodeTemplate,
        id: newNodeId,
        status: 'neutral',
        output: null,
        data: finalData,
      };
    });

    const newConnections: CanvasConnection[] = template.connections.map(connTemplate => ({
      from: nodeMapping[connTemplate.fromIndex],
      to: nodeMapping[connTemplate.toIndex],
      fromHandle: connTemplate.fromHandle,
    }));
    
    resetCanvasHistory({ nodes: newNodes, connections: newConnections });
    const newName = config.language === 'ka' ? template.nameKa : template.name;
    setCurrentProjectName(`${newName} (ასლი)`);
    setIsProjectsModalOpen(false);
    toast({ title: text('template-loaded', 'შაბლონი ჩაიტვირთა', 'Template Loaded'), description: `"${newName}"`});
  };

    // ==================== AI & AGENT ENGINE ====================

    const runWebSearch = async (prompt: string): Promise<{ content: string; sources: Source[] }> => {
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const response = await ai.models.generateContent({
                model: "gemini-2.5-flash",
                contents: prompt,
                config: { tools: [{ googleSearch: {} }] },
            });
            const textContent = response.text;
            const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
            
            const sources: Source[] = groundingChunks
                .map((chunk: any) => ({
                    uri: chunk.web?.uri || '',
                    title: chunk.web?.title || 'Untitled',
                }))
                .filter((source: Source) => source.uri);
    
            const uniqueSources = Array.from(new Map(sources.map(s => [s.uri, s])).values());
    
            return { content: textContent, sources: uniqueSources };
        } catch (e) {
            console.error("Web search failed", e);
            toast({ title: "Web Search Failed", description: (e as Error).message, variant: "destructive" });
            return { content: `Error during web search: ${(e as Error).message}`, sources: [] };
        }
    };
    
    const runAssistantProgrammatically = async (assistantId: string, prompt: string): Promise<string> => {
        try {
            const assistant = [...SUPER_ASSISTANTS, ...customAssistants].find(a => a.id === assistantId);
            if (!assistant) throw new Error(`Assistant ${assistantId} not found.`);
            
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            let systemInstruction = `You are "NFS-AI", an advanced educational assistant. Your answers must be in ${config.language === 'ka' ? 'Georgian' : 'English'}.`;
            if ('systemPrompt' in assistant && assistant.systemPrompt) {
              systemInstruction = `${assistant.systemPrompt}\n\n---\n\n${systemInstruction}`;
            }

            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
                config: { systemInstruction }
            });

            return response.text;
        } catch (e) {
             console.error(`Assistant ${assistantId} failed`, e);
            return `Error running assistant ${assistantId}: ${(e as Error).message}`;
        }
    };
    
    const executeAgentStep = useCallback(async (agentNodeId: string) => {
        const agentNode = nodes.find(n => n.id === agentNodeId);
        if (!agentNode || agentNode.type !== 'agent' || !agentNode.data.agentState) return;

        const { goal, executionHistory } = agentNode.data.agentState;

        const availableAssistants = [...SUPER_ASSISTANTS, ...customAssistants].map(a => `- ${a.id}(prompt: string): ${a.descriptionEn}`).join('\n');
        
        const historyString = executionHistory.map(h => `${h.type}: ${h.content}`).join('\n');
        
        const prompt = `You are a planner and executor agent. Your goal is: ${goal}.

Here is the history of your actions and observations so far:
${historyString}

You have access to the following tools:
- web_search(query: string): Searches the web for up-to-date information. Use this for recent events or facts.
${availableAssistants}

Based on the goal and history, decide your next step. You can:
1. Call a tool to gather more information.
2. Ask the user for clarification if the goal is ambiguous or you need more input.
3. Provide the final answer if you have enough information to achieve the goal.

Respond with a single JSON object.
`;

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
                config: {
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            thought: { type: Type.STRING },
                            action: {
                                type: Type.OBJECT,
                                properties: {
                                    tool: { type: Type.STRING },
                                    args: { type: Type.OBJECT, properties: {
                                        query: { type: Type.STRING, nullable: true },
                                        prompt: { type: Type.STRING, nullable: true },
                                        question: { type: Type.STRING, nullable: true },
                                        answer: { type: Type.STRING, nullable: true },
                                    } }
                                }
                            }
                        }
                    }
                }
            });

            const resultJson = JSON.parse(response.text);
            const { thought, action } = resultJson;
            
            let newHistoryEntry: AgentState['executionHistory'][0] | null = null;
            let newStatus: AgentState['status'] = 'acting';
            let newQuestion = '';
            
            // Update thought process immediately
            setCanvasStateWithoutHistory(prev => ({ ...prev, nodes: prev.nodes.map(n => n.id === agentNodeId ? { ...n, data: { ...n.data, agentState: { ...n.data.agentState!, thought } } } : n) }));
            
            switch (action.tool) {
                case 'web_search':
                    const searchResult = await runWebSearch(action.args.query);
                    newHistoryEntry = { type: 'observation', toolName: 'web_search', content: searchResult.content, sources: searchResult.sources };
                    break;
                case 'ask_user':
                    newStatus = 'awaiting_input';
                    newQuestion = action.args.question;
                    break;
                case 'final_answer':
                    newStatus = 'completed';
                    newHistoryEntry = { type: 'observation', content: `Final Answer: ${action.args.answer}` };
                    break;
                default: // Assistant call
                    const assistantResult = await runAssistantProgrammatically(action.tool, action.args.prompt);
                    newHistoryEntry = { type: 'observation', toolName: action.tool, content: assistantResult };
                    break;
            }

            setCanvasStateWithoutHistory(prev => {
                const updatedNodes = prev.nodes.map(n => {
                    if (n.id === agentNodeId) {
                        const newState: AgentState = {
                            ...n.data.agentState!,
                            status: newStatus,
                            question: newQuestion,
                            executionHistory: newHistoryEntry ? [...n.data.agentState!.executionHistory, newHistoryEntry] : n.data.agentState!.executionHistory,
                        };
                        return { ...n, data: { ...n.data, agentState: newState } };
                    }
                    return n;
                });
                return { ...prev, nodes: updatedNodes };
            });
            
            if (newStatus === 'completed') {
                const finalResult: AssistantResult = {
                    id: agentNodeId, type: 'agent', timestamp: Date.now(), input: { goal },
                    output: { title: `Agent Result for "${goal.substring(0,30)}..."`, summary: action.args.answer, content: action.args.answer, sources: [], nextSteps: [], confidence: 0.9 }
                };
                handleNodeCompletion(agentNodeId, 'completed', finalResult);
            } else if (newStatus === 'acting') {
                setTimeout(() => executeAgentStep(agentNodeId), 100); // Continue loop
            }

        } catch (e) {
            console.error("Agent step failed", e);
            toast({ title: "Agent Error", description: (e as Error).message, variant: "destructive" });
            handleNodeCompletion(agentNodeId, 'error', null);
        }

    }, [nodes, customAssistants, config.language, toast, setCanvasStateWithoutHistory]);

    const handleAgentUserResponse = (nodeId: string, response: string) => {
        setCanvasStateWithoutHistory(prev => {
            const updatedNodes = prev.nodes.map(n => {
                if (n.id === nodeId && n.type === 'agent' && n.data.agentState && n.data.agentState.status === 'awaiting_input') {
                    const newHistoryEntry: AgentState['executionHistory'][0] = { type: 'user_feedback', content: response };
                    const newState: AgentState = {
                        ...n.data.agentState,
                        status: 'acting',
                        executionHistory: [...n.data.agentState.executionHistory, newHistoryEntry],
                    };
                    const updatedNode: CanvasNodeData = { ...n, status: 'processing', data: { ...n.data, agentState: newState } };
                    return updatedNode;
                }
                return n;
            });
            return { ...prev, nodes: updatedNodes };
        });
        setTimeout(() => executeAgentStep(nodeId), 100);
    };

  // ==================== WORKFLOW ENGINE ====================

  const activateNodeWithResult = (nodeToActivate: CanvasNodeData, result: AssistantResult | null) => {
      const fromNode = nodes.find(n => n.output === result || n.id === result?.id);
      let prompt = '';
      if (result) {
        const fromNodeName = fromNode ? (config.language === 'ka' ? fromNode.data.nameKa || fromNode.data.name : fromNode.data.nameEn || fromNode.data.name) : text('previous-step', 'წინა ეტაპი', 'Previous Step');
        prompt = text(
            'prefilled-prompt-data',
            `ეს არის წინა საფეხურის, "${fromNodeName}", შედეგი. ამ ტექსტის საფუძველზე, გთხოვ შეასრულო შენი დავალება.\n\n---\n${result.output.content}\n---`,
            `This is the output from the previous step, "${fromNodeName}". Based on this text, please perform your task.\n\n---\n${result.output.content}\n---`
        );
      }
      handleNodeActivation(nodeToActivate, prompt);
  }

  const handleRunWorkflow = useCallback(() => {
      const inputNodes = nodes.filter(n => n.type === 'input');
      if (inputNodes.length === 0) {
        toast({ title: "Workflow Error", description: "A workflow must start with a 'Text Input' node.", variant: "destructive" });
        return;
      }
      
      setCanvasStateWithoutHistory(prev => ({
        ...prev,
        nodes: prev.nodes.map(n => ({ 
            ...n, 
            status: 'pending', 
            output: null,
            ...(n.type === 'output' && { data: { ...n.data, content: '' } })
        }))
      }));
      
      toast({ title: "Workflow Started", description: `Executing from ${inputNodes.length} input node(s).` });

      inputNodes.forEach(inputNode => {
          setCanvasStateWithoutHistory(prev => ({
              ...prev,
              nodes: prev.nodes.map(n => n.id === inputNode.id ? { ...n, status: 'completed' } : n)
          }));

          const result: AssistantResult = {
              id: inputNode.id,
              type: 'input',
              timestamp: Date.now(),
              input: inputNode.data.content,
              output: {
                  title: 'Initial Input',
                  summary: (inputNode.data.content || '').substring(0, 100),
                  content: inputNode.data.content || '',
                  sources: [],
                  nextSteps: [],
                  confidence: 1,
              }
          };

          const outgoingConnections = connections.filter(c => c.from === inputNode.id);
          for (const connection of outgoingConnections) {
              const nextNode = nodes.find(n => n.id === connection.to);
              if (nextNode) {
                  setTimeout(() => activateNodeWithResult(nextNode, result), 100);
              }
          }
      });
  }, [nodes, connections, toast, setCanvasStateWithoutHistory, config.language, text]);


  const handleNodeActivation = async (node: CanvasNodeData, prefilledPrompt?: string) => {
    if (node.type === 'input' || node.type === 'output') {
      return;
    }
    if (node.type === 'tool') {
        if (node.data.id === 'web_search') {
            setRunningNodeId(node.id);
            setCanvasStateWithoutHistory(prev => ({...prev, nodes: prev.nodes.map(n => n.id === node.id ? {...n, status: 'processing'} : n)}));
            const searchResult = await runWebSearch(prefilledPrompt || '');
            const result: AssistantResult = {
                id: node.id, type: 'web_search', timestamp: Date.now(), input: prefilledPrompt,
                output: { title: 'Web Search Result', summary: searchResult.content.substring(0, 200), content: searchResult.content, sources: searchResult.sources, nextSteps:[], confidence: 0.9}
            };
            handleNodeCompletion(node.id, 'completed', result);
            return;
        }
        if (node.data.link) {
            window.open(node.data.link, '_blank');
            handleNodeCompletion(node.id, 'completed', null)
        }
        return;
    }
    if (node.type === 'condition') {
        return;
    }
    if (node.type === 'agent') {
        if (!node.data.agentState || !node.data.agentState.goal.trim()) {
            toast({ title: "Agent Error", description: "Agent goal is not set. Select the node and define a goal in the inspector.", variant: "destructive"});
            return;
        }
        setRunningNodeId(node.id);
        setCanvasStateWithoutHistory(prev => ({
            ...prev,
            nodes: prev.nodes.map(n => n.id === node.id ? { ...n, status: 'processing', data: { ...n.data, agentState: {...n.data.agentState!, executionHistory: []}}} : n)
        }));
        executeAgentStep(node.id);
        return;
    }
    setRunningNodeId(node.id);
    setCanvasStateWithoutHistory(prev => ({
        ...prev,
        nodes: prev.nodes.map(n => n.id === node.id ? { ...n, status: 'processing' } : n)
    }));
    setSelectedAssistantInfo({
        assistant: node.data as Assistant | AITeammate | CustomAssistant,
        nodeId: node.id,
        prefilledPrompt,
    });
  };

  const handleNodeCompletion = useCallback(async (nodeId: string, status: 'completed' | 'error', result: AssistantResult | null) => {
      let currentNodes: CanvasNodeData[] = [];
      
      const markBranchAsSkipped = (startNodeId: string) => {
          setCanvasStateWithoutHistory(prev => {
              const nodesToSkip = new Set<string>();
              const queue = [startNodeId];
              nodesToSkip.add(startNodeId);

              while (queue.length > 0) {
                  const currentId = queue.shift()!;
                  const outgoingConns = prev.connections.filter(c => c.from === currentId);
                  for (const conn of outgoingConns) {
                      if (!nodesToSkip.has(conn.to)) {
                          nodesToSkip.add(conn.to);
                          queue.push(conn.to);
                      }
                  }
              }
              return { ...prev, nodes: prev.nodes.map(n => nodesToSkip.has(n.id) ? { ...n, status: 'skipped' } : n) };
          });
      };

      setCanvasStateWithoutHistory(prevCanvasState => {
          currentNodes = prevCanvasState.nodes.map(node =>
              node.id === nodeId ? { ...node, status, output: result } : node
          );
          return { ...prevCanvasState, nodes: currentNodes };
      });
      
      setRunningNodeId(null);
      
      if (status === 'completed') {
          const outgoingConnections = connections.filter(c => c.from === nodeId);
          for (const connection of outgoingConnections) {
              const nextNode = currentNodes.find(n => n.id === connection.to);
              if (!nextNode) continue;

              if (nextNode.type === 'output') {
                  setCanvasStateWithoutHistory(prev => ({
                      ...prev,
                      nodes: prev.nodes.map(n =>
                          n.id === nextNode.id ? {
                              ...n,
                              status: 'completed',
                              data: { ...n.data, content: (n.data.content || '') + (result?.output.content || '') + '\n\n' }
                          } : n
                      )
                  }));
              } else if (nextNode.type === 'condition') {
                  setCanvasStateWithoutHistory(prev => ({ ...prev, nodes: prev.nodes.map(n => n.id === nextNode.id ? { ...n, status: 'completed' } : n)}));
                  const keyword = nextNode.data.condition?.keyword?.toLowerCase() || '';
                  const content = result?.output.content?.toLowerCase() || '';
                  const conditionMet = keyword ? content.includes(keyword) : false;

                  const trueConn = connections.find(c => c.from === nextNode.id && c.fromHandle === 'true');
                  const falseConn = connections.find(c => c.from === nextNode.id && c.fromHandle === 'false');

                  const connToFollow = conditionMet ? trueConn : falseConn;
                  const connToSkip = conditionMet ? falseConn : trueConn;

                  if (connToFollow) {
                      const nodeToActivate = currentNodes.find(n => n.id === connToFollow.to);
                      if (nodeToActivate) {
                          setTimeout(() => activateNodeWithResult(nodeToActivate, result), 100);
                      }
                  }
                  if (connToSkip) {
                      markBranchAsSkipped(connToSkip.to);
                  }
              } else {
                  setTimeout(() => activateNodeWithResult(nextNode, result), 100);
              }
          }
      }
      
      setTimeout(() => {
        setCanvasStateWithoutHistory(currentCanvasState => {
            const isWorkflowRunning = currentCanvasState.nodes.some(n => n.status === 'processing' || n.status === 'pending');
            if (!isWorkflowRunning) {
               toast({ title: "Workflow Complete", description: "All tasks have been executed." });
            }
            return currentCanvasState;
        });
      }, 200)

  }, [connections, toast, setCanvasStateWithoutHistory]);
  
  // ==================== CANVAS HANDLERS ====================
  const handleAddNode = useCallback((item: any, type: 'assistant' | 'tool' | 'teammate' | 'custom_assistant' | 'condition' | 'input' | 'output' | 'agent', position: { x: number; y: number }) => {
    setCanvasState(prevState => {
      const nodeId = `${type}-${item.id}-${Date.now()}`;
      
      let nodeData: any = { ...item };
      if (type === 'input' || type === 'output') {
          nodeData = { ...CORE_TOOLS.find(t => t.id === item.id), content: '' };
      }
      if (type === 'agent') {
        nodeData.agentState = {
            goal: '',
            status: 'neutral',
            thought: '',
            executionHistory: [],
            question: ''
        }
      }

      const newNode: CanvasNodeData = {
        id: nodeId,
        type,
        data: nodeData,
        position,
        status: 'neutral',
        output: null,
      };
      return { ...prevState, nodes: [...prevState.nodes, newNode] };
    });
  }, [setCanvasState]);

  const handleNodePositionChange = useCallback((nodeId: string, newPosition: { x: number; y: number }) => {
    setCanvasStateWithoutHistory(prevState => ({ // Use without history for better dragging performance
      ...prevState,
      nodes: prevState.nodes.map(node =>
        node.id === nodeId ? { ...node, position: newPosition } : node
      )
    }));
  }, [setCanvasStateWithoutHistory]);
  
  const handleNodePositionChangeFinal = useCallback((nodeId: string, finalPosition: {x: number, y: number}) => {
    // This function can be called on mouse up after dragging to create a single history entry
    setCanvasState(prevState => ({
      ...prevState,
      nodes: prevState.nodes.map(node =>
        node.id === nodeId ? { ...node, position: finalPosition } : node
      )
    }));
  }, [setCanvasState]);
  
  const handleNodeDataChange = useCallback((nodeId: string, newData: Partial<CanvasNodeData['data']>) => {
    setCanvasState(prev => ({
        ...prev,
        nodes: prev.nodes.map(n => 
            n.id === nodeId ? { ...n, data: { ...n.data, ...newData } } : n
        )
    }));
  }, [setCanvasState]);
  
  const handleAgentGoalSave = useCallback((nodeId: string, newAgentState: Partial<AgentState>) => {
     setCanvasState(prev => ({
        ...prev,
        nodes: prev.nodes.map(n => 
            n.id === nodeId ? { ...n, data: { ...n.data, agentState: { ...n.data.agentState!, ...newAgentState} } } : n
        )
    }));
  }, [setCanvasState]);

  const handleConnectionsChange = (newConnections: CanvasConnection[]) => {
      setCanvasState(prev => ({ ...prev, connections: newConnections }));
  };

  const handleDeleteNode = useCallback((nodeId: string) => {
    if (selectedNodeId === nodeId) {
        setSelectedNodeId(null);
    }
    setCanvasState(prevState => ({
      nodes: prevState.nodes.filter(n => n.id !== nodeId),
      connections: prevState.connections.filter(c => c.from !== nodeId && c.to !== nodeId)
    }));
  }, [setCanvasState, selectedNodeId]);
  
  const handleViewNodeResult = (nodeId: string) => {
    const node = nodes.find(n => n.id === nodeId);
    if (node && node.output) {
      setViewingNodeResult(node.output);
    }
  };
  
  const handleCreateAssistant = (newAssistant: Omit<CustomAssistant, 'id'>) => {
      setCustomAssistants(prev => {
          const fullAssistant = { ...newAssistant, id: `custom-${Date.now()}` };
          const updated = [...prev, fullAssistant];
          localStorage.setItem(getCustomAssistantsKey(), JSON.stringify(updated));
          toast({ title: "Expert Created", description: `Successfully created "${newAssistant.nameEn}".`});
          return updated;
      });
      setIsCreateAssistantModalOpen(false);
  };
  
  const handleUpdateConditionNode = (nodeId: string, newCondition: ConditionData) => {
    setCanvasState(prev => ({
        ...prev,
        nodes: prev.nodes.map(n => n.id === nodeId ? { ...n, data: { ...n.data, condition: newCondition } } : n)
    }));
  };

  // ==================== ADVANCED UI HANDLERS ====================
  const handleShowQuickAdd = useCallback((screenPos: {x: number, y: number}, canvasPos: {x: number, y: number}) => {
    setQuickAddPalette({ ...screenPos, canvasPos });
  }, []);

  const handleShowContextMenu = useCallback((x: number, y: number, target: {type: 'canvas'} | {type: 'node', id: string}) => {
    let actions: ContextMenuAction[] = [];
    if (target.type === 'canvas') {
        actions = [
            { label: text('add-node', 'დამატება', 'Add Node'), icon: PlusCircle, action: () => handleShowQuickAdd({x, y}, {x,y}) }, // This needs canvas coords
            { label: text('fit-view', 'მორგება', 'Fit to View'), icon: Maximize, action: () => {} }, // Fit view action
        ];
    } else { // 'node'
        const node = nodes.find(n => n.id === target.id);
        if (!node) return;
        
        if (node.output) {
            actions.push({ label: text('view-result', 'შედეგის ნახვა', 'View Result'), icon: Eye, action: () => handleViewNodeResult(target.id) });
        }
        actions.push({ label: text('copy', 'კოპირება', 'Copy'), icon: Copy, action: () => {} }); // Copy action
        actions.push({ label: text('delete', 'წაშლა', 'Delete'), icon: Trash2, action: () => handleDeleteNode(target.id), isDestructive: true });
    }
    setContextMenu({ x, y, actions });
  }, [nodes, text, handleShowQuickAdd, handleDeleteNode, handleViewNodeResult]);

  // ==================== EVENT HANDLERS ====================
  const handleThemeToggle = () => {
    setConfig(prev => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }));
  };
  
  const handleLanguageToggle = () => {
    setConfig(prev => ({ ...prev, language: prev.language === 'ka' ? 'en' : 'ka' }));
  };
  
  const handleLoginToggle = () => {
    if (config.user) {
        setConfig(prev => ({ ...prev, user: null }));
    } else {
        const lastRole = localStorage.getItem('last-login-role') || 'teacher';
        const nextRole = lastRole === 'student' ? 'teacher' : 'student';
        setConfig(prev => ({
          ...prev,
          user: {
            id: nextRole === 'student' ? '1' : '2',
            name: nextRole === 'student' ? 'Nino' : 'Mr. Avaliani',
            email: nextRole === 'student' ? 'nino@nfs.edu.ge' : 'avaliani@nfs.edu.ge',
            role: nextRole as 'student' | 'teacher',
            isAuthenticated: true
          }
        }));
        localStorage.setItem('last-login-role', nextRole);
    }
  };

  const handleHeaderAssistantSelect = (assistantId: string) => {
    const assistant = SUPER_ASSISTANTS.find(a => a.id === assistantId);
    if (assistant) {
      setSelectedAssistantInfo({ assistant });
    }
  };
  
  const handleModalClose = (outcome?: { status: 'completed' | 'error', result: AssistantResult | null }) => {
    const { nodeId } = selectedAssistantInfo || {};
    if (outcome && nodeId) {
        handleNodeCompletion(nodeId, outcome.status, outcome.result);
    } else if(nodeId) {
        setRunningNodeId(null);
        setCanvasStateWithoutHistory(prev => ({
          ...prev,
          nodes: prev.nodes.map(node => 
            (node.id === nodeId && node.status === 'processing') ? { ...node, status: 'neutral' } : node
          )
        }));
    }
    setSelectedAssistantInfo(null);
  };
  
  // ==================== KEYBOARD SHORTCUTS ====================
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isEditingText = document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA';
      
      if (isEditingText) return;

      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
      const isUndo = (isMac ? e.metaKey : e.ctrlKey) && e.key === 'z' && !e.shiftKey;
      const isRedo = (isMac ? e.metaKey && e.shiftKey : e.ctrlKey) && (isMac ? e.key === 'z' : e.key === 'y');
      
      if (e.key === 'Escape') {
          setContextMenu(null);
          setQuickAddPalette(null);
      }
      if (isUndo) {
        e.preventDefault();
        undoCanvas();
      } else if (isRedo) {
        e.preventDefault();
        redoCanvas();
      } else if ((e.key === 'Delete' || e.key === 'Backspace') && selectedNodeId) {
        handleDeleteNode(selectedNodeId);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedNodeId, handleDeleteNode, undoCanvas, redoCanvas]);

  // ==================== COMPONENT RENDER ====================
  return (
    <div className={`h-screen bg-background text-foreground transition-colors duration-300 flex flex-col overflow-hidden`}>
      <Header 
        config={config} 
        onThemeToggle={handleThemeToggle} 
        onLanguageToggle={handleLanguageToggle} 
        onLoginToggle={handleLoginToggle}
        onAssistantSelect={handleHeaderAssistantSelect}
        currentProjectName={currentProjectName}
        onProjects={() => setIsProjectsModalOpen(true)}
        onRun={handleRunWorkflow}
        onUndo={undoCanvas}
        onRedo={redoCanvas}
        canUndo={canUndoCanvas}
        canRedo={canRedoCanvas}
        isToolboxCollapsed={isToolboxCollapsed}
        isInspectorCollapsed={isInspectorCollapsed}
        onToggleToolbox={() => setIsToolboxCollapsed(prev => !prev)}
        onToggleInspector={() => setIsInspectorCollapsed(prev => !prev)}
      />

      <main className="flex-grow flex relative overflow-hidden" onClick={() => { setContextMenu(null); setQuickAddPalette(null); }}>
        <Toolbox 
            language={config.language} 
            onAddNode={handleAddNode}
            onOpenCreateAssistant={() => setIsCreateAssistantModalOpen(true)}
            customAssistants={customAssistants}
            isCollapsed={isToolboxCollapsed}
        />
        
        <div className="flex-grow relative h-full" ref={canvasContainerRef}>
            <ProjectCanvas
                language={config.language}
                nodes={nodes}
                connections={connections}
                onNodePositionChange={handleNodePositionChange}
                onNodePositionChangeFinal={handleNodePositionChangeFinal}
                onNodeDataChange={handleNodeDataChange}
                onConnectionsChange={handleConnectionsChange}
                onNodeActivate={handleNodeActivation}
                onViewNodeResult={handleViewNodeResult}
                onDeleteNode={handleDeleteNode}
                runningNodeId={runningNodeId}
                viewTransform={viewTransform}
                onViewTransformChange={setViewTransform}
                selectedNodeId={selectedNodeId}
                onSelectedNodeIdChange={setSelectedNodeId}
                onAddNode={handleAddNode}
                onShowQuickAdd={handleShowQuickAdd}
                onShowContextMenu={handleShowContextMenu}
            />
            <Button
                variant="ghost" size="icon"
                className={`absolute top-2 left-2 z-20 transition-opacity ${isToolboxCollapsed ? 'opacity-100' : 'opacity-0'}`}
                onClick={() => setIsToolboxCollapsed(false)}
            >
                <PanelRightClose className="h-5 w-5" />
            </Button>

            <Button
                variant="ghost" size="icon"
                className={`absolute top-2 right-2 z-20 transition-opacity ${isInspectorCollapsed ? 'opacity-100' : 'opacity-0'}`}
                onClick={() => setIsInspectorCollapsed(false)}
            >
                <PanelLeftClose className="h-5 w-5" />
            </Button>
            <MiniMap nodes={nodes} viewTransform={viewTransform} canvasRef={canvasContainerRef} onViewTransformChange={setViewTransform} />
            <ZoomControls viewTransform={viewTransform} onViewTransformChange={setViewTransform} nodes={nodes} canvasRef={canvasContainerRef} />
        </div>

        <InspectorPanel
            language={config.language}
            selectedNode={selectedNode}
            onNodeDataChange={handleNodeDataChange}
            onNodeConditionSave={handleUpdateConditionNode}
            onAgentGoalSave={handleAgentGoalSave}
            onAgentUserResponse={handleAgentUserResponse}
            isCollapsed={isInspectorCollapsed}
        />

      </main>
      
       <Dialog open={!!viewingNodeResult} onOpenChange={(isOpen) => !isOpen && setViewingNodeResult(null)}>
        <DialogContent className="sm:max-w-3xl h-[85vh] flex flex-col">
            <AssistantResultDisplay result={viewingNodeResult} language={config.language}/>
        </DialogContent>
      </Dialog>

      <CreateAssistantModal
        isOpen={isCreateAssistantModalOpen}
        onClose={() => setIsCreateAssistantModalOpen(false)}
        onCreate={handleCreateAssistant}
        language={config.language}
      />
      
      <ProjectsModal
        isOpen={isProjectsModalOpen}
        onClose={() => setIsProjectsModalOpen(false)}
        language={config.language}
        savedProjects={getSavedProjectNames()}
        currentProjectName={currentProjectName}
        templates={TEMPLATES}
        onLoadProject={handleLoadProject}
        onSaveProject={handleSaveProject}
        onDeleteProject={handleDeleteProject}
        onRenameProject={handleRenameProject}
        onNewProject={handleNewProject}
        onLoadTemplate={handleLoadTemplate}
      />
      
      <AssistantModal
        isOpen={!!selectedAssistantInfo}
        assistant={selectedAssistantInfo?.assistant || null}
        initialPrompt={selectedAssistantInfo?.prefilledPrompt}
        onClose={handleModalClose}
        config={config}
        setIsProcessing={setIsProcessing}
        isProcessing={isProcessing}
        setHistory={setHistory}
      />

      {quickAddPalette && (
          <QuickAddPalette 
              x={quickAddPalette.x}
              y={quickAddPalette.y}
              language={config.language}
              customAssistants={customAssistants}
              allAssistants={SUPER_ASSISTANTS}
              allTeammates={AI_TEAMMATES}
              allTools={[...AI_TOOLS, ...TOOLS]}
              onAddNode={(item, type) => handleAddNode(item, type, quickAddPalette.canvasPos)}
              onClose={() => setQuickAddPalette(null)}
          />
      )}
      
      {contextMenu && (
          <ContextMenu
              x={contextMenu.x}
              y={contextMenu.y}
              actions={contextMenu.actions}
              onClose={() => setContextMenu(null)}
          />
      )}
    </div>
  );
};

export default App;
