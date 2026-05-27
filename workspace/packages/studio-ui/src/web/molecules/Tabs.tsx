// Tabs — controlled compound. Wrapper Box + atom-equivalent Trigger 버튼.
//
// 사용:
//   <Tabs value={tab} onValueChange={setTab}>
//     <Tabs.List>
//       <Tabs.Trigger value="a">A</Tabs.Trigger>
//     </Tabs.List>
//     <Tabs.Panel value="a">...</Tabs.Panel>
//   </Tabs>
//
// a11y: WAI-ARIA Tabs 패턴. Trigger↔Panel 을 id 로 상호 연결
// (aria-controls / aria-labelledby), roving tabindex (active 만 0),
// ←/→/Home/End 방향키로 focus + 선택 동시 이동 (automatic activation).
//
// LayoutableProps forward — Tabs root 가 자기 자리 결정 가능.

import {
  createContext,
  useContext,
  useId,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import { Box } from "../primitives";
import { joinClass } from "../internal/joinClass";
import type { LayoutableProps } from "../resolvers/layout";

import { tabList, tabTrigger, tabTriggerActive } from "./Tabs.css";

type TabsContextValue = {
  value: string;
  onValueChange: (value: string) => void;
  baseId: string;
};

const TabsContext = createContext<TabsContextValue | null>(null);

const useTabs = () => {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error("Tabs.* must be used inside <Tabs>.");
  return ctx;
};

const triggerId = (baseId: string, value: string) => `${baseId}-tab-${value}`;
const panelId = (baseId: string, value: string) => `${baseId}-panel-${value}`;

export type TabsProps = {
  value: string;
  onValueChange: (value: string) => void;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

const TabsRoot = ({ value, onValueChange, children, className, style, ...layoutRest }: TabsProps) => {
  const baseId = useId();
  return (
    <TabsContext.Provider value={{ value, onValueChange, baseId }}>
      <Box className={className} style={style} {...layoutRest}>
        {children}
      </Box>
    </TabsContext.Provider>
  );
};

const TabsList = ({
  children,
  className,
  style,
  ...layoutRest
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps) => (
  <Box role="tablist" className={joinClass(tabList, className)} style={style} {...layoutRest}>
    {children}
  </Box>
);

type TabsTriggerProps = {
  value: string;
  children: ReactNode;
} & LayoutableProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "value" | "children" | "color">;

const TabsTrigger = ({
  value,
  children,
  className,
  type = "button",
  onKeyDown,
  ...rest
}: TabsTriggerProps) => {
  const ctx = useTabs();
  const active = ctx.value === value;

  // roving tabindex 의 방향키 이동 — tablist 내 enabled tab 들을 DOM 에서 훑어
  // focus + 선택을 함께 옮긴다 (selection follows focus).
  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented) return;
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(e.key)) return;
    const list = e.currentTarget.closest('[role="tablist"]');
    if (!list) return;
    const tabs = Array.from(
      list.querySelectorAll<HTMLButtonElement>('[role="tab"]:not([disabled])'),
    );
    const idx = tabs.indexOf(e.currentTarget);
    if (idx === -1) return;
    e.preventDefault();
    let next = idx;
    if (e.key === "ArrowRight") next = (idx + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    const target = tabs[next];
    if (!target) return;
    target.focus();
    const nextValue = target.dataset.value;
    if (nextValue !== undefined) ctx.onValueChange(nextValue);
  };

  return (
    <Box
      as="button"
      type={type}
      role="tab"
      id={triggerId(ctx.baseId, value)}
      aria-selected={active}
      aria-controls={panelId(ctx.baseId, value)}
      tabIndex={active ? 0 : -1}
      data-active={active}
      data-value={value}
      onClick={() => ctx.onValueChange(value)}
      onKeyDown={handleKeyDown}
      className={joinClass(
        "studio-ui-is-interactive",
        tabTrigger,
        active ? tabTriggerActive : undefined,
        className,
      )}
      {...rest}
    >
      {children}
    </Box>
  );
};

const TabsPanel = ({
  value,
  children,
  className,
  style,
  ...layoutRest
}: {
  value: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps) => {
  const ctx = useTabs();
  if (ctx.value !== value) return null;
  return (
    <Box
      role="tabpanel"
      id={panelId(ctx.baseId, value)}
      aria-labelledby={triggerId(ctx.baseId, value)}
      tabIndex={0}
      className={className}
      style={style}
      {...layoutRest}
    >
      {children}
    </Box>
  );
};

export const Tabs = Object.assign(TabsRoot, {
  List: TabsList,
  Trigger: TabsTrigger,
  Panel: TabsPanel,
});
