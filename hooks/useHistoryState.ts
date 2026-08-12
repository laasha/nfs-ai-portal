
import { useState, useCallback } from 'react';

type HistoryState<T> = {
  past: T[];
  present: T;
  future: T[];
};

export const useHistoryState = <T>(initialState: T) => {
  const [history, setHistory] = useState<HistoryState<T>>({
    past: [],
    present: initialState,
    future: [],
  });

  const setState = useCallback((newState: T | ((prevState: T) => T)) => {
    setHistory(currentHistory => {
      const newPresent = newState instanceof Function ? newState(currentHistory.present) : newState;
      
      if (JSON.stringify(newPresent) === JSON.stringify(currentHistory.present)) {
          return currentHistory;
      }

      return {
        past: [...currentHistory.past, currentHistory.present],
        present: newPresent,
        future: [],
      };
    });
  }, []);
  
  const setStateWithoutHistory = useCallback((newState: T | ((prevState: T) => T)) => {
      setHistory(currentHistory => {
          const newPresent = newState instanceof Function ? newState(currentHistory.present) : newState;
          return { ...currentHistory, present: newPresent };
      });
  }, []);

  const resetHistory = useCallback((newState: T) => {
    setHistory({
        past: [],
        present: newState,
        future: [],
    });
  }, []);

  const undo = useCallback(() => {
    setHistory(currentHistory => {
      if (currentHistory.past.length === 0) {
        return currentHistory;
      }
      const previous = currentHistory.past[currentHistory.past.length - 1];
      const newPast = currentHistory.past.slice(0, currentHistory.past.length - 1);
      return {
        past: newPast,
        present: previous,
        future: [currentHistory.present, ...currentHistory.future],
      };
    });
  }, []);

  const redo = useCallback(() => {
    setHistory(currentHistory => {
      if (currentHistory.future.length === 0) {
        return currentHistory;
      }
      const next = currentHistory.future[0];
      const newFuture = currentHistory.future.slice(1);
      return {
        past: [...currentHistory.past, currentHistory.present],
        present: next,
        future: newFuture,
      };
    });
  }, []);

  const canUndo = history.past.length > 0;
  const canRedo = history.future.length > 0;

  return { 
      state: history.present, 
      setState, 
      undo, 
      redo, 
      canUndo, 
      canRedo,
      setStateWithoutHistory,
      resetHistory
  };
};