import { useState, useEffect } from 'react';

type ToastProps = {
  id: number;
  title: string;
  description?: string;
  variant?: 'default' | 'destructive';
};

let memoryState: ToastProps[] = [];
let listeners: Function[] = [];

export function useToast() {
  const [toasts, setToasts] = useState<ToastProps[]>(memoryState);

  useEffect(() => {
    listeners.push(setToasts);
    return () => {
      listeners = listeners.filter((l) => l !== setToasts);
    };
  }, []);

  const toast = ({ title, description, variant = 'default' }: Omit<ToastProps, 'id'>) => {
    const id = Date.now();
    const newToast = { id, title, description, variant };
    memoryState = [...memoryState, newToast];
    listeners.forEach((listener) => listener(memoryState));

    setTimeout(() => {
      memoryState = memoryState.filter((t) => t.id !== id);
      listeners.forEach((listener) => listener(memoryState));
    }, 3000);
  };

  return { toast, toasts };
}