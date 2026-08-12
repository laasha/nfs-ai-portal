
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { AppConfig, AITool, Assistant } from '../../types';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Input } from '../ui/input';
import { AI_TOOLS, SUPER_ASSISTANTS } from '../../constants';
import {
    Languages, Sun, Moon, Command, LogIn, LogOut, Search, ChevronRight, AppleLogo, BookOpen,
    FolderOpen, Zap, RotateCcw, RotateCw, PanelLeftClose, PanelRightClose
} from '../icons';

interface HeaderProps {
    config: AppConfig;
    onThemeToggle: () => void;
    onLanguageToggle: () => void;
    onLoginToggle: () => void;
    onAssistantSelect: (id: string) => void;
    currentProjectName: string | null;
    onProjects: () => void;
    onRun: () => void;
    onUndo: () => void;
    onRedo: () => void;
    canUndo: boolean;
    canRedo: boolean;
    isToolboxCollapsed: boolean;
    isInspectorCollapsed: boolean;
    onToggleToolbox: () => void;
    onToggleInspector: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
    config, onThemeToggle, onLanguageToggle, onLoginToggle, onAssistantSelect, currentProjectName,
    onProjects, onRun, onUndo, onRedo, canUndo, canRedo, 
    isToolboxCollapsed, isInspectorCollapsed, onToggleToolbox, onToggleInspector
}) => {
    const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
    const [commandSearch, setCommandSearch] = useState('');
    const [activeIndex, setActiveIndex] = useState(0);
    const commandInputRef = useRef<HTMLInputElement>(null);
    const resultsContainerRef = useRef<HTMLDivElement>(null);

    const text = (key: string, ka: string, en: string) => config.language === 'ka' ? ka : en;
    
    const projectNameText = currentProjectName || text('untitled-project', 'უსათაურო პროექტი', 'Untitled Project');

    useEffect(() => {
        const handleGlobalKeyDown = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                setIsCommandPaletteOpen(prev => !prev);
            }
            if (e.key === 'Escape') {
                setIsCommandPaletteOpen(false);
            }
        };
        document.addEventListener('keydown', handleGlobalKeyDown);
        return () => document.removeEventListener('keydown', handleGlobalKeyDown);
    }, []);

    const commandPaletteResults = useMemo(() => {
        const lowerCaseSearch = commandSearch.toLowerCase();
        
        const assistants = SUPER_ASSISTANTS.map(a => ({ type: 'assistant' as const, data: a }));
        const tools = AI_TOOLS.map(t => ({ type: 'tool' as const, data: t }));
        
        const allItems = [...assistants, ...tools];

        if (!lowerCaseSearch) return allItems;

        return allItems.filter(item => {
            const data = item.data;
            let name: string;
            // Type guard to check if it's an Assistant or AITool
            if ('nameEn' in data) { 
                name = config.language === 'ka' ? data.name : data.nameEn;
            } else { 
                name = config.language === 'ka' ? (data as AITool).nameKa : data.name;
            }
            return name.toLowerCase().includes(lowerCaseSearch);
        });
    }, [commandSearch, config.language]);
    
    useEffect(() => {
        if (isCommandPaletteOpen) {
            setActiveIndex(0);
            setTimeout(() => commandInputRef.current?.focus(), 100);
        }
    }, [isCommandPaletteOpen]);

    useEffect(() => {
        const activeElement = resultsContainerRef.current?.querySelector(`[data-index="${activeIndex}"]`);
        activeElement?.scrollIntoView({ block: 'nearest' });
    }, [activeIndex]);

    useEffect(() => {
        if (!isCommandPaletteOpen) return;

        const handlePaletteKeyDown = (e: KeyboardEvent) => {
            const resultsLength = commandPaletteResults.length;
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (resultsLength > 0) setActiveIndex(prev => (prev + 1) % resultsLength);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (resultsLength > 0) setActiveIndex(prev => (prev - 1 + resultsLength) % resultsLength);
            } else if (e.key === 'Enter') {
                e.preventDefault();
                const selected = commandPaletteResults[activeIndex];
                if (selected) {
                    if (selected.type === 'assistant') onAssistantSelect(selected.data.id);
                    else if (selected.type === 'tool') window.open(selected.data.link, '_blank');
                    setIsCommandPaletteOpen(false);
                }
            }
        };

        const target = commandInputRef.current;
        target?.addEventListener('keydown', handlePaletteKeyDown);
        return () => target?.removeEventListener('keydown', handlePaletteKeyDown);

    }, [isCommandPaletteOpen, activeIndex, commandPaletteResults, onAssistantSelect]);

    return (
        <>
            <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shrink-0">
                <div className="container flex h-14 items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Button variant="ghost" size="icon" onClick={onToggleToolbox} className={isToolboxCollapsed ? 'hidden' : 'flex'} title={text('toggle-toolbox', 'ინსტრუმენტების ჩვენება/დამალვა', 'Toggle Toolbox')}>
                            <PanelLeftClose className="h-5 w-5" />
                        </Button>
                        <AppleLogo className="h-8 w-8 text-red-500" />
                        <div className="flex flex-col justify-center">
                            <h1 className="text-lg font-semibold leading-none">{projectNameText}</h1>
                        </div>
                    </div>
                    
                    <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-1 p-1 bg-background border rounded-lg shadow-sm">
                        <Button variant="ghost" size="sm" onClick={onProjects} className="gap-2" title={text('manage-projects', 'პროექტების მართვა', 'Manage Projects')}><FolderOpen className="h-4 w-4" />{text('projects', 'პროექტები', 'Projects')}</Button>
                        <div className="w-px h-6 bg-border mx-1"></div>
                        <Button variant="ghost" size="icon" onClick={onUndo} disabled={!canUndo} title={text('undo', 'უკან დაბრუნება', 'Undo')}><RotateCcw className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon" onClick={onRedo} disabled={!canRedo} title={text('redo', 'გამეორება', 'Redo')}><RotateCw className="h-4 w-4" /></Button>
                        <div className="w-px h-6 bg-border mx-1"></div>
                        <Button size="sm" onClick={onRun} className="gap-2 bg-green-600 hover:bg-green-700 text-white" title={text('run-workflow', 'სამუშაო პროცესის გაშვება', 'Run Workflow')}>
                            <Zap className="h-4 w-4" />{text('run-workflow', 'გაშვება', 'Run')}
                        </Button>
                    </div>

                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" onClick={() => setIsCommandPaletteOpen(true)} className="hidden md:flex" title={text('command-palette', 'სწრაფი ძებნა (Ctrl+K)', 'Quick Search (Ctrl+K)')}><Command className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon" onClick={onLanguageToggle} title={text('change-language', 'ენის შეცვლა', 'Change Language')}><Languages className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon" onClick={onThemeToggle} title={text('toggle-theme', 'თემის შეცვლა', 'Toggle Theme')}>{config.theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}</Button>
                        {config.user
                            ? <Button variant="ghost" size="sm" onClick={onLoginToggle}><LogOut className="h-4 w-4 mr-2" />{config.user.name}</Button>
                            : <Button onClick={onLoginToggle}><LogIn className="h-4 w-4 mr-2" />{text('login', 'შესვლა', 'Login')}</Button>}
                        <Button variant="ghost" size="icon" onClick={onToggleInspector} className={isInspectorCollapsed ? 'hidden' : 'flex'} title={text('toggle-inspector', 'ინსპექტორის ჩვენება/დამალვა', 'Toggle Inspector')}>
                            <PanelRightClose className="h-5 w-5" />
                        </Button>
                    </div>
                </div>
            </header>

            <Dialog open={isCommandPaletteOpen} onOpenChange={setIsCommandPaletteOpen}>
                <DialogContent className="sm:max-w-2xl">
                    <DialogHeader><DialogTitle>{text('command-palette', 'სწრაფი მოძებნა', 'Quick Search')}</DialogTitle><DialogDescription>{text('command-desc', 'მოძებნეთ ხელსაწყოები, ასისტენტები ან ბრძანებები', 'Search for tools, assistants, or commands')}</DialogDescription></DialogHeader>
                    <div className="relative"><Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input ref={commandInputRef} placeholder={text('command-search', 'ჩაწერეთ საძიებო სიტყვა...', 'Type to search...')} value={commandSearch} onChange={(e) => setCommandSearch(e.target.value)} className="pl-10" /></div>
                    <div ref={resultsContainerRef} className="max-h-96 overflow-y-auto space-y-1">
                        {commandPaletteResults.slice(0, 10).map((item, index) => {
                            let Icon, name, category;
                            if (item.type === 'assistant') {
                                Icon = item.data.icon;
                                name = config.language === 'ka' ? item.data.name : item.data.nameEn;
                                category = text('assistant', 'ექსპერტი', 'Expert');
                            } else { // type is 'tool'
                                Icon = ChevronRight;
                                name = config.language === 'ka' ? (item.data as AITool).nameKa : item.data.name;
                                category = text('tool', 'ხელსაწყო', 'Tool');
                            }
                            const isActive = index === activeIndex;

                            return <button 
                                key={item.data.id} 
                                data-index={index}
                                className={`w-full flex items-center justify-between text-left p-2 rounded-md transition-colors ${isActive ? 'bg-accent' : 'hover:bg-accent/50'}`} 
                                onClick={() => {
                                    if (item.type === 'assistant') onAssistantSelect(item.data.id);
                                    else if (item.type === 'tool') window.open(item.data.link, '_blank');
                                    setIsCommandPaletteOpen(false);
                                }}
                            >
                                <div className="flex items-center gap-3"><Icon className="h-4 w-4 text-muted-foreground" /><span>{name}</span></div>
                                <span className="text-xs text-muted-foreground">{category}</span>
                            </button>
                        })}
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
};