import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { ICONS } from './icons';
import { CustomAssistant } from '../types';

interface CreateAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (assistant: Omit<CustomAssistant, 'id'>) => void;
  language: 'ka' | 'en';
}

export const CreateAssistantModal: React.FC<CreateAssistantModalProps> = ({ isOpen, onClose, onCreate, language }) => {
  const [name, setName] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [description, setDescription] = useState('');
  const [descriptionEn, setDescriptionEn] = useState('');
  const [systemPrompt, setSystemPrompt] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('Brain');
  
  const text = (key: string, ka: string, en: string) => (language === 'ka' ? ka : en);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !nameEn.trim() || !systemPrompt.trim()) {
      // Simple validation
      alert(text('fill-required-fields', 'გთხოვთ შეავსოთ ყველა აუცილებელი ველი.', 'Please fill all required fields.'));
      return;
    }
    onCreate({
      name,
      nameEn,
      description,
      descriptionEn,
      systemPrompt,
      iconName: selectedIcon,
    });
    // Reset form
    setName('');
    setNameEn('');
    setDescription('');
    setDescriptionEn('');
    setSystemPrompt('');
    setSelectedIcon('Brain');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{text('create-new-expert', 'ახალი AI ექსპერტის შექმნა', 'Create New AI Expert')}</DialogTitle>
          <DialogDescription>
            {text('define-your-expert', 'განსაზღვრეთ თქვენი პერსონალური ასისტენტის შესაძლებლობები.', 'Define the capabilities of your custom assistant.')}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name-ka">{text('name-ka', 'სახელი (ქართულად)', 'Name (Georgian)')}</Label>
              <Input id="name-ka" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div>
              <Label htmlFor="name-en">{text('name-en', 'სახელი (ინგლისურად)', 'Name (English)')}</Label>
              <Input id="name-en" value={nameEn} onChange={(e) => setNameEn(e.target.value)} required />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="desc-ka">{text('desc-ka', 'აღწერა (ქართულად)', 'Description (Georgian)')}</Label>
                <Input id="desc-ka" value={description} onChange={(e) => setDescription(e.target.value)} />
              </div>
              <div>
                <Label htmlFor="desc-en">{text('desc-en', 'აღწერა (ინგლისურად)', 'Description (English)')}</Label>
                <Input id="desc-en" value={descriptionEn} onChange={(e) => setDescriptionEn(e.target.value)} />
              </div>
          </div>
          <div>
            <Label htmlFor="system-prompt">
              {text('system-prompt', 'სისტემური ინსტრუქცია (System Prompt)', 'System Prompt')}
              <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="system-prompt"
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              required
              rows={5}
              placeholder={text('prompt-placeholder', 'მაგ: "შენ ხარ ისტორიკოსი, რომელიც სპეციალიზდება მე-20 საუკუნის საქართველოზე..."', 'e.g., "You are a historian specializing in 20th century Georgia..."')}
            />
          </div>
          <div>
            <Label>{text('select-icon', 'აირჩიეთ აიკონი', 'Select Icon')}</Label>
            <div className="grid grid-cols-8 gap-2 border p-2 rounded-md mt-1">
              {Object.keys(ICONS).map(iconName => {
                const Icon = ICONS[iconName];
                return (
                  <Button
                    key={iconName}
                    type="button"
                    variant={selectedIcon === iconName ? 'default' : 'outline'}
                    size="icon"
                    onClick={() => setSelectedIcon(iconName)}
                  >
                    <Icon className="h-5 w-5" />
                  </Button>
                );
              })}
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <Button type="button" variant="ghost" onClick={onClose}>
              {text('cancel', 'გაუქმება', 'Cancel')}
            </Button>
            <Button type="submit">{text('create', 'შექმნა', 'Create')}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
