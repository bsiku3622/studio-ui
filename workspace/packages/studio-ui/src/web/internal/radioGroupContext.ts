// RadioGroup context — Radio (atom) 와 RadioGroup (molecule) 가 공유.
// internal/ 자리 — atom 이 molecule 을 import 하지 않도록.

import { createContext } from "react";

export type RadioGroupContextValue = {
  name: string;
  value: string | undefined;
  onChange: (value: string) => void;
  disabled: boolean;
};

export const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);
