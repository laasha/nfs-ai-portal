
import { useCallback } from 'react';

interface ToastProps {
  title: string;
  description?: string;
  variant?: 'default' | 'destructive';
}

export const useToast = () => {
  const toast = useCallback(({ title, description, variant }: ToastProps) => {
    const message = `${title}${description ? `: ${description}` : ''}`;
    
    if (variant === 'destructive') {
      console.error(`[DESTRUCTIVE TOAST] ${message}`);
    } else {
      console.log(`[TOAST] ${message}`);
    }
    
    // For a simple, framework-agnostic notification, we use window.alert.
    // In a real app, this would be replaced with a more sophisticated toast component.
    alert(message);
  }, []);

  return { toast };
};