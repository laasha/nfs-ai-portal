
import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { FolderOpen, Trash2, PenTool, PlusCircle, Copy } from './icons';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { CanvasTemplate } from '../types';
import { getIcon } from './icons';

interface ProjectsModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: 'ka' | 'en';
  savedProjects: string[];
  currentProjectName: string | null;
  templates: CanvasTemplate[];
  onLoadProject: (name: string) => void;
  onSaveProject: (name: string) => void;
  onDeleteProject: (name: string) => void;
  onRenameProject: (oldName: string, newName: string) => void;
  onNewProject: () => void;
  onLoadTemplate: (template: CanvasTemplate) => void;
}

export const ProjectsModal: React.FC<ProjectsModalProps> = ({
  isOpen, onClose, language, savedProjects, currentProjectName, templates,
  onLoadProject, onSaveProject, onDeleteProject, onRenameProject, onNewProject, onLoadTemplate
}) => {
  const [newProjectName, setNewProjectName] = useState('');

  useEffect(() => {
    if (isOpen) {
      setNewProjectName(currentProjectName || '');
    }
  }, [isOpen, currentProjectName]);

  const text = (key: string, ka: string, en: string) => (language === 'ka' ? ka : en);

  const handleSave = () => {
    if (newProjectName.trim()) {
      onSaveProject(newProjectName.trim());
    }
  };
  
  const handleRename = (oldName: string) => {
    const newName = prompt(text('prompt-new-name', 'შეიყვანეთ ახალი სახელი:', 'Enter new name:'), oldName);
    if (newName && newName.trim() && newName.trim() !== oldName) {
      onRenameProject(oldName, newName.trim());
    }
  };

  const handleDelete = (name: string) => {
    if (confirm(text('confirm-delete', `დარწმუნებული ხართ, რომ გსურთ პროექტის "${name}" წაშლა?`, `Are you sure you want to delete project "${name}"?`))) {
      onDeleteProject(name);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-4xl h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>{text('manage-projects', 'პროექტების მართვა', 'Manage Projects')}</DialogTitle>
          <DialogDescription>
            {text('projects-desc-ext', 'შექმენით, ჩატვირთეთ, შეინახეთ, ან დაიწყეთ შაბლონით.', 'Create, load, save, or start from a template.')}
          </DialogDescription>
        </DialogHeader>
        
        <Tabs defaultValue="projects" className="flex-grow mt-4">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="projects">{text('my-projects', 'ჩემი პროექტები', 'My Projects')}</TabsTrigger>
                <TabsTrigger value="templates">{text('templates', 'შაბლონები', 'Templates')}</TabsTrigger>
            </TabsList>
            <TabsContent value="projects" className="mt-4 h-[calc(100%-50px)]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full overflow-hidden">
                  {/* Left Side: Project List */}
                  <div className="flex flex-col gap-4 overflow-y-auto pr-2">
                     <Button onClick={onNewProject} variant="outline" className="w-full gap-2">
                        <PlusCircle className="h-4 w-4" />
                        {text('new-project', 'ახალი პროექტი', 'New Project')}
                    </Button>
                    <h3 className="font-semibold text-lg border-b pb-2">{text('saved-projects', 'შენახული პროექტები', 'Saved Projects')}</h3>
                    {savedProjects.length > 0 ? (
                      <div className="space-y-2">
                        {savedProjects.map(name => (
                          <Card key={name} className={`p-3 flex items-center justify-between transition-colors ${currentProjectName === name ? 'bg-accent' : ''}`}>
                            <span className="font-medium truncate pr-2">{name}</span>
                            <div className="flex items-center gap-1 flex-shrink-0">
                              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleRename(name)} title={text('rename', 'გადარქმევა', 'Rename')}><PenTool className="h-4 w-4" /></Button>
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => handleDelete(name)} title={text('delete', 'წაშლა', 'Delete')}><Trash2 className="h-4 w-4" /></Button>
                              <Button size="sm" onClick={() => onLoadProject(name)}>{text('load', 'ჩატვირთვა', 'Load')}</Button>
                            </div>
                          </Card>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center text-muted-foreground py-10">
                        <FolderOpen className="h-12 w-12 mx-auto mb-2" />
                        <p>{text('no-projects', 'შენახული პროექტები არ მოიძებნა.', 'No saved projects found.')}</p>
                      </div>
                    )}
                  </div>
                  
                  {/* Right Side: Save Current */}
                  <div className="flex flex-col gap-4 border-l pl-6">
                    <h3 className="font-semibold text-lg border-b pb-2">{text('save-current', 'მიმდინარე პროექტის შენახვა', 'Save Current Project')}</h3>
                     <div>
                        <Label htmlFor="project-name">{text('project-name', 'პროექტის სახელი', 'Project Name')}</Label>
                        <Input
                            id="project-name"
                            value={newProjectName}
                            onChange={(e) => setNewProjectName(e.target.value)}
                            placeholder={text('project-name-placeholder', 'ჩემი კვლევის გეგმა', 'My Research Plan')}
                        />
                     </div>
                     <Button onClick={handleSave} disabled={!newProjectName.trim()}>
                        {savedProjects.includes(newProjectName.trim()) ? text('save-changes', 'ცვლილებების შენახვა', 'Save Changes') : text('save-as', 'შენახვა როგორც', 'Save As')}
                     </Button>
                     <div className="mt-auto pt-4 text-xs text-muted-foreground">
                        <p>{text('storage-notice', 'პროექტები ინახება თქვენი ბრაუზერის ლოკალურ საცავში.', 'Projects are saved in your browser\'s local storage.')}</p>
                     </div>
                  </div>
                </div>
            </TabsContent>
            <TabsContent value="templates" className="mt-4 h-[calc(100%-50px)] overflow-y-auto">
                 <div className="space-y-4">
                    {templates.map(template => {
                        const Icon = getIcon(template.iconName);
                        const name = language === 'ka' ? template.nameKa : template.name;
                        const description = language === 'ka' ? template.descriptionKa : template.description;
                        return (
                            <Card key={template.id} className="p-4 flex items-start gap-4">
                                <Icon className="h-8 w-8 text-primary mt-1 flex-shrink-0" />
                                <div className="flex-grow">
                                    <h4 className="font-semibold">{name}</h4>
                                    <p className="text-sm text-muted-foreground">{description}</p>
                                </div>
                                <Button size="sm" onClick={() => onLoadTemplate(template)} className="gap-2 self-center">
                                    <Copy className="h-4 w-4" />
                                    {text('use-template', 'გამოყენება', 'Use Template')}
                                </Button>
                            </Card>
                        )
                    })}
                 </div>
            </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};