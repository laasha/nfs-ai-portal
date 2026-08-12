

import React, { useState, useEffect } from 'react';
import { CanvasNodeData, ConditionData, AgentState } from '../../types';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { MousePointer, CheckCircle, Eye, Bot, Brain, getIcon } from '../icons';

interface InspectorPanelProps {
  language: 'ka' | 'en';
  selectedNode: CanvasNodeData | null;
  onNodeDataChange: (nodeId: string, newData: Partial<CanvasNodeData['data']>) => void;
  onNodeConditionSave: (nodeId: string, newCondition: ConditionData) => void;
  onAgentGoalSave: (nodeId: string, newAgentState: Partial<AgentState>) => void;
  onAgentUserResponse: (nodeId: string, response: string) => void;
  isCollapsed: boolean;
}

export const InspectorPanel: React.FC<InspectorPanelProps> = ({ 
    language, selectedNode, onNodeDataChange, onNodeConditionSave, 
    onAgentGoalSave, onAgentUserResponse, isCollapsed 
}) => {

  const text = (key: string, ka: string, en: string) => (language === 'ka' ? ka : en);
  
  const [agentResponse, setAgentResponse] = useState('');

  useEffect(() => {
    if (selectedNode?.type !== 'agent' || selectedNode.data.agentState?.status !== 'awaiting_input') {
        setAgentResponse('');
    }
  }, [selectedNode]);

  if (isCollapsed) return null;

  const renderContent = () => {
    if (!selectedNode) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-4">
          <MousePointer className="h-12 w-12 mb-4" />
          <h3 className="font-semibold">{text('no-node-selected', 'არცერთი ბლოკი არაა მონიშნული', 'No Node Selected')}</h3>
          <p className="text-sm">{text('select-node-to-inspect', 'მონიშნეთ ბლოკი, რომ ნახოთ მისი პარამეტრები.', 'Select a node on the canvas to inspect its properties.')}</p>
        </div>
      );
    }
    
    const name = language === 'ka' ? (selectedNode.data.nameKa || selectedNode.data.name) : (selectedNode.data.nameEn || selectedNode.data.name);
    const description = language === 'ka' ? (selectedNode.data.descriptionKa || selectedNode.data.description) : (selectedNode.data.descriptionEn || selectedNode.data.description);
    
    let Icon;
    if (selectedNode.type === 'custom_assistant' && selectedNode.data.iconName) {
        Icon = getIcon(selectedNode.data.iconName);
    } else {
        Icon = selectedNode.data.icon;
    }


    return (
        <div className="p-4 space-y-4">
            <Card>
                <CardHeader>
                    <div className="flex items-start gap-3">
                       {Icon && <div className="p-2 bg-primary/10 rounded-md mt-1"><Icon className="h-5 w-5 text-primary" /></div>}
                        <div>
                            <CardTitle>{name}</CardTitle>
                            <CardDescription>{description}</CardDescription>
                        </div>
                    </div>
                </CardHeader>
            </Card>

            {selectedNode.type === 'input' && (
                <Card>
                    <CardHeader><CardTitle>{text('content', 'შინაარსი', 'Content')}</CardTitle></CardHeader>
                    <CardContent>
                        <Textarea 
                            value={selectedNode.data.content || ''} 
                            onChange={(e) => onNodeDataChange(selectedNode.id, { content: e.target.value })}
                            placeholder={text('enter-text', 'შეიყვანეთ ტექსტი...', 'Enter text here...')}
                            rows={8}
                        />
                    </CardContent>
                </Card>
            )}

            {selectedNode.type === 'condition' && (
                <Card>
                    <CardHeader><CardTitle>{text('logic-settings', 'ლოგიკის პარამეტრები', 'Logic Settings')}</CardTitle></CardHeader>
                    <CardContent>
                        <form onSubmit={(e) => {
                            e.preventDefault();
                            const formData = new FormData(e.currentTarget);
                            const keyword = formData.get('keyword') as string;
                            onNodeConditionSave(selectedNode.id, { conditionType: 'keyword_contains', keyword });
                        }}>
                           <Label htmlFor="keyword">{text('keyword', 'საკვანძო სიტყვა', 'Keyword')}</Label>
                           <Input
                                name="keyword"
                                defaultValue={selectedNode.data.condition?.keyword || ''}
                                placeholder={text('keyword-placeholder', 'მაგ: "დადასტურებულია"', 'e.g., "approved"')}
                            />
                            <p className="text-xs text-muted-foreground mt-1">{text('case-insensitive', 'რეგისტრი არ არის მნიშვნელოვანი.', 'The check is case-insensitive.')}</p>
                            <Button type="submit" size="sm" className="mt-3 w-full">{text('save-changes', 'ცვლილებების შენახვა', 'Save Changes')}</Button>
                        </form>
                    </CardContent>
                </Card>
            )}
            
            {selectedNode.type === 'agent' && (
                <>
                    <Card>
                        <CardHeader><CardTitle>{text('agent-goal', 'აგენტის მიზანი', 'Agent Goal')}</CardTitle></CardHeader>
                        <CardContent>
                            <Textarea 
                                defaultValue={selectedNode.data.agentState?.goal || ''} 
                                onBlur={(e) => onAgentGoalSave(selectedNode.id, { goal: e.target.value })}
                                placeholder={text('agent-goal-placeholder', 'მაგ: მოიძიე ინფორმაცია კლიმატის ცვლილების შესახებ...', 'e.g., Research the latest findings on climate change...')}
                                rows={4}
                            />
                        </CardContent>
                    </Card>

                    {selectedNode.data.agentState?.status === 'awaiting_input' && (
                        <Card className="border-primary shadow-lg animate-pulse">
                            <CardHeader>
                                <CardTitle>{text('agent-question', 'აგენტის შეკითხვა', "Agent's Question")}</CardTitle>
                                <CardDescription>{selectedNode.data.agentState.question}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={(e) => { e.preventDefault(); onAgentUserResponse(selectedNode.id, agentResponse); }}>
                                    <Textarea 
                                        value={agentResponse}
                                        onChange={(e) => setAgentResponse(e.target.value)}
                                        placeholder={text('your-answer', 'თქვენი პასუხი...', 'Your answer...')}
                                        rows={3}
                                    />
                                    <Button type="submit" size="sm" className="mt-2 w-full">{text('send-response', 'პასუხის გაგზავნა', 'Send Response')}</Button>
                                </form>
                            </CardContent>
                        </Card>
                    )}

                    <Card>
                        <CardHeader><CardTitle>{text('execution-history', 'შესრულების ისტორია', 'Execution History')}</CardTitle></CardHeader>
                        <CardContent className="max-h-64 overflow-y-auto space-y-3 custom-scrollbar pr-2">
                           {(selectedNode.data.agentState?.executionHistory || []).length > 0 ? (
                                selectedNode.data.agentState?.executionHistory.map((entry, index) => (
                                    <div key={index} className="text-sm p-2 rounded-md bg-muted/50">
                                        <p><span className="font-semibold">{entry.type}:</span> {entry.content}</p>
                                        {entry.sources && entry.sources.length > 0 && (
                                            <div className="mt-1">
                                                <h4 className="text-xs font-semibold">{text('sources', 'წყაროები', 'Sources')}:</h4>
                                                <ul className="list-disc pl-4">
                                                    {entry.sources.map((source, s_index) => (
                                                        <li key={s_index} className="text-xs truncate">
                                                            <a href={source.uri} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{source.title || source.uri}</a>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}
                                    </div>
                                ))
                           ) : (
                               <p className="text-sm text-muted-foreground">{text('no-history', 'ისტორია ცარიელია.', 'No history yet.')}</p>
                           )}
                        </CardContent>
                    </Card>
                </>
            )}
            
            {selectedNode.output && (
                 <Card>
                    <CardHeader>
                        <div className="flex justify-between items-center">
                            <CardTitle className="flex items-center gap-2"><CheckCircle className="h-5 w-5 text-green-500" />{text('result', 'შედეგი', 'Result')}</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground bg-muted/50 p-2 rounded-md max-h-48 overflow-y-auto custom-scrollbar">
                           {selectedNode.output.output.summary || selectedNode.output.output.content.substring(0, 200)}...
                        </p>
                    </CardContent>
                </Card>
            )}
        </div>
    )
  };

  return (
    <aside className="w-80 border-l bg-background flex flex-col h-full z-10 shrink-0">
      <div className="flex-grow overflow-y-auto">
        {renderContent()}
      </div>
    </aside>
  );
};
