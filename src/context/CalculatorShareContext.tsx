import React, { createContext, useCallback, useContext, useRef } from 'react';

interface CalculatorShareContextValue {
  registerResultGetter: (getter: () => string) => () => void;
  getLatestResultText: () => string | null;
}

const CalculatorShareContext = createContext<CalculatorShareContextValue | null>(null);

export function CalculatorShareProvider({ children }: { children: React.ReactNode }) {
  const getterRef = useRef<(() => string) | null>(null);

  const registerResultGetter = useCallback((getter: () => string) => {
    getterRef.current = getter;
    return () => {
      if (getterRef.current === getter) {
        getterRef.current = null;
      }
    };
  }, []);

  const getLatestResultText = useCallback(() => {
    try {
      return getterRef.current ? getterRef.current() : null;
    } catch {
      return null;
    }
  }, []);

  return (
    <CalculatorShareContext.Provider value={{ registerResultGetter, getLatestResultText }}>
      {children}
    </CalculatorShareContext.Provider>
  );
}

export function useCalculatorShare() {
  return useContext(CalculatorShareContext);
}
