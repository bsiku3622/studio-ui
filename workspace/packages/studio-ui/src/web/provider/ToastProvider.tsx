// ToastProvider — 토스트 dispatch 자리. App-level Provider.
//
// 책임:
//   1. queue state 보유 (items: ToastInstance[])
//   2. show / dismiss / dismissAll API 를 context 로 노출 (useToast 가 소비)
//   3. Toast.Region (portal + z-tier=toast) 안에 적층 렌더
//
// Toast molecule 의 시각 / auto-dismiss 는 그대로. Provider 는 *큐 + dispatch* 만.

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import type { StatusTypes } from "../../core";

import { Toast } from "../molecules/Toast";

export type ToastInput = {
  title?: ReactNode;
  description?: ReactNode;
  status?: Exclude<StatusTypes, "default">;
  // ms 후 auto-dismiss. 0 = no auto. default 는 Toast molecule 의 default (5000) 따름.
  duration?: number;
};

type ToastInstance = ToastInput & { id: string };

type ToastContextValue = {
  show: (input: ToastInput) => string;
  dismiss: (id: string) => void;
  dismissAll: () => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<ToastInstance[]>([]);
  const counterRef = useRef(0);

  const dismiss = useCallback((id: string) => {
    setItems((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const dismissAll = useCallback(() => {
    setItems([]);
  }, []);

  const show = useCallback((input: ToastInput): string => {
    counterRef.current += 1;
    const id = `studio-ui-toast-${counterRef.current}`;
    setItems((prev) => [...prev, { ...input, id }]);
    return id;
  }, []);

  const value = useMemo<ToastContextValue>(
    () => ({ show, dismiss, dismissAll }),
    [show, dismiss, dismissAll],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      {items.length > 0 && (
        <Toast.Region>
          {items.map((t) => (
            <Toast
              key={t.id}
              open
              onClose={() => dismiss(t.id)}
              title={t.title}
              description={t.description}
              status={t.status}
              duration={t.duration}
            />
          ))}
        </Toast.Region>
      )}
    </ToastContext.Provider>
  );
};

export const useToast = (): ToastContextValue => {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within <ToastProvider>");
  }
  return ctx;
};
