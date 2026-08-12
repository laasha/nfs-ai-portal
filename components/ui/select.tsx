
import React, { useState, createContext, useContext, PropsWithChildren, useRef, useEffect } from 'react';

interface SelectContextType {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  selectedValue: string | null;
  setSelectedValue: (value: string) => void;
  setTriggerText: (text: React.ReactNode) => void;
}

const SelectContext = createContext<SelectContextType | undefined>(undefined);

export const Select: React.FC<PropsWithChildren<{ value?: string; defaultValue?: string; onValueChange?: (value: string) => void }>> = ({ children, value, defaultValue, onValueChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<string | null>(defaultValue ?? null);
  
  const selectedValue = isControlled ? (value ?? null) : internalValue;

  const handleValueChange = (newValue: string) => {
    if (!isControlled) {
      setInternalValue(newValue);
    }
    if (onValueChange) {
      onValueChange(newValue);
    }
    setIsOpen(false);
  };

  return (
    <SelectContext.Provider value={{ isOpen, setIsOpen, selectedValue, setSelectedValue: handleValueChange, setTriggerText: () => {} }}>
      <div className="relative">{children}</div>
    </SelectContext.Provider>
  );
};

export const SelectTrigger: React.FC<PropsWithChildren<{ className?: string }>> = ({ children, className }) => {
  const context = useContext(SelectContext);
  if (!context) throw new Error('SelectTrigger must be used within a Select component');

  return (
    <button
      onClick={() => context.setIsOpen(!context.isOpen)}
      className={`flex h-9 w-full items-center justify-between rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      {children}
    </button>
  );
};

export const SelectValue: React.FC<{ placeholder?: string }> = ({ placeholder }) => {
    const context = useContext(SelectContext);
    if (!context) throw new Error('SelectValue must be used within a Select component');

    // This is a simplification. A full implementation would find the child SelectItem's content.
    return <span>{context.selectedValue || placeholder}</span>;
};

export const SelectContent: React.FC<PropsWithChildren<{ className?: string }>> = ({ children, className }) => {
  const context = useContext(SelectContext);
  const contentRef = useRef<HTMLDivElement>(null);
  if (!context) throw new Error('SelectContent must be used within a Select component');

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (contentRef.current && !contentRef.current.contains(event.target as Node)) {
        context.setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [context]);

  return context.isOpen ? (
    <div ref={contentRef} className={`absolute z-50 mt-1 w-full rounded-md border bg-popover text-popover-foreground shadow-md ${className}`}>
      {children}
    </div>
  ) : null;
};

export const SelectItem: React.FC<PropsWithChildren<{ value: string; className?: string }>> = ({ children, value, className }) => {
  const context = useContext(SelectContext);
  if (!context) throw new Error('SelectItem must be used within a Select component');

  return (
    <div
      onClick={() => context.setSelectedValue(value)}
      className={`relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 hover:bg-accent ${className}`}
    >
      {children}
    </div>
  );
};