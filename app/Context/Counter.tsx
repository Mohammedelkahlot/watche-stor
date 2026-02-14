"use client"
import { createContext, useState } from "react";

// تعريف نوع الـ context
interface CounterContextType {
  count: number;
  increment: () => void;
}

export const CounterContext = createContext<CounterContextType>({
  count: 0,
  increment: () => {} 
});

// تعريف نوع الـ Provider
interface CounterProviderProps {
  children: React.ReactNode;
}
 
export const CounterProvider = ({ children }: CounterProviderProps) => {
  const [count, setCount] = useState(0);
  const increment = () => setCount(prev => prev + 1); 
  
  const value = { count, increment };
  
  return (
    <CounterContext.Provider value={value}>
      {children}
    </CounterContext.Provider>
  );
};