

export interface Source {
  uri: string;
  title: string;
}

export interface AppConfig {
  theme: 'light' | 'dark' | 'system';
  language: 'ka' | 'en';
  user: {
    id: string;
    name: string;
    email: string;
    role: 'student' | 'teacher' | 'admin';
    isAuthenticated: boolean;
  } | null;
}

export interface AITool {
  id: string;
  name: string;
  nameKa: string;
  description: string;
  descriptionKa: string;
  category: string;
  categoryKa: string;
  tags: string[];
  isFree: boolean;
  isK12Recommended: boolean;
  hasGeorgianUI: boolean;
  link: string;
  rating?: number;
  usageCount?: number;
}

export interface AssistantResult {
  id: string;
  type: string;
  timestamp: number;
  input: any;
  output: {
    title: string;
    summary: string;
    content: any;
    sources?: Source[];
    nextSteps: string[];
    confidence: number;
    reflectionNotes?: string;
    verificationStatus?: 'verified' | 'unverified' | 'conflicted';
  };
}

export interface Assistant {
    id: string;
    name: string;
    nameEn: string;
    description: string;
    descriptionEn: string;
    icon: React.FC<any>;
    category: string;
}

export interface CustomAssistant {
    id: string;
    name: string;
    nameEn: string;
    description: string;
    descriptionEn: string;
    iconName: string; 
    systemPrompt: string;
}

export interface ConditionData {
    conditionType: 'keyword_contains';
    keyword: string;
}

export type AgentStatus = 'neutral' | 'thinking' | 'acting' | 'awaiting_input' | 'completed' | 'error';

export interface AgentState {
    goal: string;
    status: AgentStatus;
    thought: string;
    executionHistory: {
        type: 'tool_call' | 'observation' | 'user_feedback';
        content: string;
        sources?: Source[];
        toolName?: string;
    }[];
    question: string;
}


export interface CanvasNodeData {
  id: string;
  type: 'assistant' | 'tool' | 'teammate' | 'custom_assistant' | 'condition' | 'input' | 'output' | 'agent';
  data: {
      id: string;
      name: string;
      nameKa?: string;
      nameEn?: string;
      icon?: React.FC<any>;
      condition?: ConditionData;
      content?: string;
      agentState?: AgentState;
      [key: string]: any;
  }; 
  position: { x: number; y: number };
  status: 'neutral' | 'completed' | 'pending' | 'error' | 'processing' | 'skipped';
  output?: AssistantResult | null;
}

export interface CanvasConnection {
  from: string; // ID of the source node
  to: string; // ID of the target node
  fromHandle?: 'true' | 'false' | 'output';
}

export interface AITeammate {
  id:string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  icon: React.FC<any>;
  role: 'synthesizer' | 'devil_advocate' | 'facilitator';
}

export interface CanvasTemplate {
  id: string;
  name: string;
  nameKa: string;
  description: string;
  descriptionKa: string;
  iconName: string; 
  nodes: Omit<CanvasNodeData, 'id' | 'status' | 'output'>[];
  connections: {
    fromIndex: number;
    toIndex: number;
    fromHandle?: 'true' | 'false' | 'output';
  }[];
}