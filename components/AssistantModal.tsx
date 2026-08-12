import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Chat } from "@google/genai";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { useToast } from '../hooks/use-toast';
import { AppConfig, AssistantResult, Assistant, AITeammate, CustomAssistant } from '../types';
import { Upload, X, Brain, User } from './icons';
import { getIcon } from './icons';

// Helper to convert File to Gemini's format
async function fileToGenerativePart(file: File) {
    const base64EncodedDataPromise = new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
        reader.readAsDataURL(file);
    });
    return {
        inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
    };
}

interface Message {
    role: 'user' | 'model';
    parts: any[];
    timestamp: number;
    filePreviewUrl?: string;
}

interface AssistantModalProps {
    isOpen: boolean;
    assistant: Assistant | AITeammate | CustomAssistant | null;
    initialPrompt?: string;
    onClose: (outcome?: { status: 'completed' | 'error', result: AssistantResult | null }) => void;
    config: AppConfig;
    isProcessing: boolean;
    setIsProcessing: (isProcessing: boolean) => void;
    setHistory: React.Dispatch<React.SetStateAction<AssistantResult[]>>;
}

export const AssistantModal: React.FC<AssistantModalProps> = ({
    isOpen, assistant, initialPrompt, onClose, config, isProcessing, setIsProcessing, setHistory
}) => {
    const [textInput, setTextInput] = useState('');
    const [fileInput, setFileInput] = useState<File | null>(null);
    const [filePreview, setFilePreview] = useState<string | null>(null);
    const [chat, setChat] = useState<Chat | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [interactionOutcome, setInteractionOutcome] = useState<{ status: 'completed' | 'error', result: AssistantResult | null } | null>(null);
    
    const fileInputRef = useRef<HTMLInputElement>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    
    const { toast } = useToast();

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages, isProcessing]);

    useEffect(() => {
        if (isOpen && assistant) {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            
            let systemInstruction = `You are "NFS-AI", an advanced educational assistant from Newton Free School. Your persona is helpful, encouraging, and an expert in pedagogy. You are chatting with a ${config.user?.role || 'user'}. Your goal is to empower them. Your answers must be in ${config.language === 'ka' ? 'Georgian' : 'English'}. For complex requests, use markdown formatting for clarity.`;
            
            if ('systemPrompt' in assistant && assistant.systemPrompt) {
              systemInstruction = `${assistant.systemPrompt}\n\n---\n\n${systemInstruction}`;
            }

            const newChat = ai.chats.create({
              model: 'gemini-2.5-flash',
              config: { systemInstruction },
            });

            setChat(newChat);
            setMessages([]);
            setInteractionOutcome(null);
            setTextInput(initialPrompt || '');
            setFileInput(null);
            if (filePreview) {
                URL.revokeObjectURL(filePreview);
                setFilePreview(null);
            }
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen, assistant, initialPrompt]);
    
    useEffect(() => {
        return () => {
            if (filePreview) URL.revokeObjectURL(filePreview);
        };
    }, [filePreview]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        setFileInput(file);
        if (filePreview) URL.revokeObjectURL(filePreview);
        setFilePreview(file ? URL.createObjectURL(file) : null);
    };

    const clearFile = () => {
        setFileInput(null);
        if (filePreview) URL.revokeObjectURL(filePreview);
        setFilePreview(null);
        if(fileInputRef.current) fileInputRef.current.value = "";
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!textInput.trim() && !fileInput) return;
        if (!chat) {
            toast({ title: "Chat not initialized", variant: "destructive" });
            return;
        }

        setIsProcessing(true);
        setInteractionOutcome(null);
        const userParts: any[] = [{ text: textInput }];
        if (fileInput) {
            userParts.push(await fileToGenerativePart(fileInput));
        }

        const userMessage: Message = { 
            role: 'user', 
            parts: userParts, 
            timestamp: Date.now(),
            filePreviewUrl: filePreview
        };
        const currentMessages = [...messages, userMessage];
        setMessages(currentMessages);

        try {
            const responseStream = await chat.sendMessageStream({ message: userParts });
            
            // Only clear input after the request is successfully sent.
            setTextInput('');
            clearFile();

            let modelMessage: Message = { role: 'model', parts: [{ text: '' }], timestamp: Date.now() + 1 };
            setMessages(prev => [...prev, modelMessage]);

            let fullResponseText = '';
            for await (const chunk of responseStream) {
                const chunkText = chunk.text;
                if (chunkText) {
                    fullResponseText += chunkText;
                    
                    const newModelMessage = {
                        ...modelMessage,
                        parts: [{ text: fullResponseText }],
                    };
                    
                    setMessages(prev => {
                        const newMessages = [...prev.slice(0, -1), newModelMessage];
                        return newMessages;
                    });
                }
            }
            
            const finalResult: AssistantResult = {
                id: `res-${Date.now()}`,
                type: assistant?.id || 'unknown',
                timestamp: Date.now(),
                input: currentMessages,
                output: {
                    title: `Result from ${assistant?.nameEn}`,
                    summary: fullResponseText.substring(0, 200),
                    content: fullResponseText,
                    sources: [],
                    nextSteps: [],
                    confidence: 0.95
                }
            };
            setInteractionOutcome({ status: 'completed', result: finalResult });
            setHistory(prev => [finalResult, ...prev]);

        } catch (error) {
            toast({ title: "An Error Occurred", description: error instanceof Error ? error.message : "Failed to communicate with the AI.", variant: "destructive" });
             // On error, revert the UI state
             setMessages(currentMessages); // Revert to messages before the optimistic update
             setTextInput(userMessage.parts.find(p => p.text)?.text || '');
             if(userMessage.filePreviewUrl) {
                setFilePreview(userMessage.filePreviewUrl);
                // Note: We can't easily restore the File object itself, but preview is kept.
             }

             setInteractionOutcome({ status: 'error', result: null });
        } finally {
            setIsProcessing(false);
        }
    };

    const text = (key: string, ka: string, en: string) => config.language === 'ka' ? ka : en;

    if (!assistant) return null;
    
    const renderMessageContent = (msg: Message) => {
        const contentParts = [];
        if (msg.filePreviewUrl) {
            contentParts.push(<img key="img" src={msg.filePreviewUrl} alt="User upload" className="max-w-xs rounded-md my-2" />);
        }
        const textPart = msg.parts.find(p => p.text);
        if (textPart) {
            contentParts.push(<p key="text" className="whitespace-pre-wrap">{textPart.text}</p>);
        }
        return contentParts;
    };
    
    const assistantName = config.language === 'ka' ? assistant.name : assistant.nameEn;
    const AssistantIcon = 'iconName' in assistant ? getIcon(assistant.iconName) : assistant.icon;

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose(interactionOutcome || undefined)}>
            <DialogContent className="sm:max-w-2xl h-[80vh] flex flex-col">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <AssistantIcon className="h-5 w-5" />
                        {assistantName}
                    </DialogTitle>
                    <DialogDescription>
                        {text('chat-with', 'ესაუბრეთ ', 'Chat with ')} {assistantName}
                    </DialogDescription>
                </DialogHeader>

                <div className="flex-grow overflow-y-auto pr-4 -mr-4 space-y-4">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                             {msg.role === 'model' && <div className="p-2 rounded-full bg-primary/10 flex-shrink-0"><Brain className="h-5 w-5 text-primary"/></div>}
                             <div className={`p-3 rounded-lg max-w-lg ${msg.role === 'model' ? 'bg-muted' : 'bg-primary text-primary-foreground'}`}>
                                {renderMessageContent(msg)}
                             </div>
                            {msg.role === 'user' && <div className="p-2 rounded-full bg-secondary flex-shrink-0"><User className="h-5 w-5 text-secondary-foreground"/></div>}
                        </div>
                    ))}
                     {isProcessing && messages[messages.length-1]?.role === 'model' && (
                        <div className="flex items-start gap-3">
                           <div className="p-2 rounded-full bg-primary/10 flex-shrink-0"><Brain className="h-5 w-5 text-primary animate-pulse"/></div>
                           <div className="p-3 rounded-lg bg-muted flex items-center">
                               <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                               <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.15s] mx-1"></div>
                               <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                           </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div className="pt-4 border-t">
                    <form onSubmit={handleSubmit} className="relative">
                         {filePreview && (
                            <div className="absolute bottom-full mb-2 p-1 border bg-background rounded-md shadow-sm">
                                <img src={filePreview} alt="Preview" className="h-16 w-16 object-cover rounded" />
                                <Button variant="ghost" size="icon" className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-muted" onClick={clearFile}><X className="h-3 w-3" /></Button>
                            </div>
                         )}
                        <Textarea
                            value={textInput}
                            onChange={(e) => setTextInput(e.target.value)}
                            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) handleSubmit(e); }}
                            placeholder={text('type-message', 'დაწერეთ შეტყობინება...', 'Type a message...')}
                            className="pr-24"
                            disabled={isProcessing}
                        />
                        <div className="absolute right-2 bottom-2 flex items-center gap-1">
                             <Button type="button" variant="ghost" size="icon" onClick={() => fileInputRef.current?.click()} disabled={isProcessing}>
                                <Upload className="h-4 w-4" />
                            </Button>
                            <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/png, image/jpeg, image/webp" />
                            <Button type="submit" size="icon" disabled={isProcessing || (!textInput.trim() && !fileInput)}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 15.5a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15m0-1a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13m4.471-5.544a.5.5 0 0 0-.707 0L8.5 12.193l-1.765-1.764a.5.5 0 1 0-.707.707l2.121 2.121a.5.5 0 0 0 .707 0l4.243-4.242a.5.5 0 0 0 0-.707"/></svg>
                            </Button>
                        </div>
                    </form>
                </div>

            </DialogContent>
        </Dialog>
    );
};