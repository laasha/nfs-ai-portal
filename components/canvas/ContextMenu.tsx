
import React, { useEffect, useRef } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { IconProps } from '../icons';

interface ContextMenuAction {
  label: string;
  action: () => void;
  icon: React.FC<IconProps>;
  isDestructive?: boolean;
}

interface ContextMenuProps {
  x: number;
  y: number;
  onClose: () => void;
  actions: ContextMenuAction[];
}

export const ContextMenu: React.FC<ContextMenuProps> = ({ x, y, onClose, actions }) => {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };
    // Use timeout to avoid closing the menu on the same click that opened it
    setTimeout(() => document.addEventListener('mousedown', handleClickOutside), 0);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClose]);

  return (
    <div ref={menuRef} style={{ top: y, left: x }} className="absolute z-50">
      <Card className="min-w-[150px] p-1 shadow-xl border bg-popover">
        {actions.map((item, index) => (
          <Button
            key={index}
            variant="ghost"
            size="sm"
            className={`w-full justify-start gap-2 px-2 ${item.isDestructive ? 'text-destructive hover:bg-destructive/10 hover:text-destructive focus:bg-destructive/10 focus:text-destructive' : ''}`}
            onClick={() => {
              item.action();
              onClose();
            }}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </Button>
        ))}
      </Card>
    </div>
  );
};