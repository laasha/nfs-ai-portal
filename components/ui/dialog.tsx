import React, { useState, useContext, createContext, PropsWithChildren } from 'react';
import { X } from '../icons';

interface DialogContextType {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const DialogContext = createContext<DialogContextType | undefined>(undefined);

export const Dialog: React.FC<PropsWithChildren<{ open?: boolean; onOpenChange?: (open: boolean) => void; }>> = ({ children, open, onOpenChange }) => {
  const [internalOpen, setInternalOpen] = useState(false);
  
  const isOpen = open ?? internalOpen;
  const setIsOpen = onOpenChange ?? setInternalOpen;

  return (
    <DialogContext.Provider value={{ isOpen, setIsOpen }}>
      {children}
    </DialogContext.Provider>
  );
};

export const DialogTrigger: React.FC<PropsWithChildren<{ asChild?: boolean }>> = ({ children, asChild = false }) => {
  const context = useContext(DialogContext);
  if (!context) {
    throw new Error('DialogTrigger must be used within a Dialog');
  }
  
  const child = React.Children.only(children) as React.ReactElement<any>;

  if (asChild) {
    return React.cloneElement(child, {
      onClick: (...args: any[]) => {
        context.setIsOpen(true);
        if (child.props.onClick) {
          child.props.onClick(...args);
        }
      },
    });
  }

  return (
    <div onClick={() => context.setIsOpen(true)} style={{ display: 'inline-block' }}>
      {children}
    </div>
  );
};


export const DialogContent: React.FC<PropsWithChildren<{ className?: string }>> = ({ children, className }) => {
  const context = useContext(DialogContext);
  if (!context) {
    throw new Error('DialogContent must be used within a Dialog');
  }

  if (!context.isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50" onMouseDown={() => context.setIsOpen(false)}>
      <div
        className={`relative bg-background p-6 shadow-lg rounded-lg border w-full max-w-lg ${className}`}
        onMouseDown={(e) => e.stopPropagation()}
      >
        {children}
        <button
          onClick={() => context.setIsOpen(false)}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </button>
      </div>
    </div>
  );
};

export const DialogHeader: React.FC<PropsWithChildren<{ className?: string }>> = ({ children, className }) => (
  <div className={`flex flex-col space-y-1.5 text-center sm:text-left ${className}`}>
    {children}
  </div>
);

export const DialogTitle: React.FC<PropsWithChildren<{ className?: string }>> = ({ children, className }) => (
  <h2 className={`text-lg font-semibold leading-none tracking-tight ${className}`}>
    {children}
  </h2>
);

export const DialogDescription: React.FC<PropsWithChildren<{ className?: string }>> = ({ children, className }) => (
  <p className={`text-sm text-muted-foreground ${className}`}>
    {children}
  </p>
);
