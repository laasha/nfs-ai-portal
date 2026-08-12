import React, { useState, createContext, useContext, PropsWithChildren, useCallback } from 'react';
import { ChevronRight } from '../icons';

interface AccordionContextType {
  openItems: string[];
  toggleItem: (value: string) => void;
}

const AccordionContext = createContext<AccordionContextType | undefined>(undefined);

export const Accordion: React.FC<PropsWithChildren<{ type: 'single' | 'multiple', defaultValue?: string | string[] }>> = ({ children, type, defaultValue }) => {
  const [openItems, setOpenItems] = useState<string[]>(() => {
    if (defaultValue) {
        return Array.isArray(defaultValue) ? defaultValue : [defaultValue];
    }
    return [];
  });

  const toggleItem = useCallback((value: string) => {
    if (type === 'single') {
        setOpenItems(prev => prev.includes(value) ? [] : [value]);
    } else {
        setOpenItems(prev => prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]);
    }
  }, [type]);

  return (
    <AccordionContext.Provider value={{ openItems, toggleItem }}>
      <div className="w-full">{children}</div>
    </AccordionContext.Provider>
  );
};

interface AccordionItemContextType {
    isExpanded: boolean;
    value: string;
}

const AccordionItemContext = createContext<AccordionItemContextType | undefined>(undefined);

export const AccordionItem: React.FC<PropsWithChildren<{ value: string; className?: string }>> = ({ children, value, className }) => {
  const accordionContext = useContext(AccordionContext);
  if (!accordionContext) {
    throw new Error('AccordionItem must be used within an Accordion');
  }
  const isExpanded = accordionContext.openItems.includes(value);

  return (
    <AccordionItemContext.Provider value={{ isExpanded, value }}>
        <div className={`border-b ${className}`}>{children}</div>
    </AccordionItemContext.Provider>
  );
};

export const AccordionTrigger: React.FC<PropsWithChildren<{ className?: string }>> = ({ children, className }) => {
  const accordionContext = useContext(AccordionContext);
  const itemContext = useContext(AccordionItemContext);

  if (!accordionContext || !itemContext) {
    throw new Error('AccordionTrigger must be used within an AccordionItem');
  }
  
  return (
    <button
      onClick={() => accordionContext.toggleItem(itemContext.value)}
      className={`flex flex-1 items-center justify-between py-4 text-sm font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-90 ${className}`}
      data-state={itemContext.isExpanded ? 'open' : 'closed'}
    >
      {children}
      <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" />
    </button>
  );
};


export const AccordionContent: React.FC<PropsWithChildren<{ className?: string }>> = ({ children, className }) => {
    const itemContext = useContext(AccordionItemContext);
     if (!itemContext) {
        throw new Error('AccordionContent must be used within an AccordionItem');
    }

    return itemContext.isExpanded ? (
        <div className={`overflow-hidden text-sm transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down ${className}`}>
            <div className="pb-4 pt-0">{children}</div>
        </div>
    ) : null;
};