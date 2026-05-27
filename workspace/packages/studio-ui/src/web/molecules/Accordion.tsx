// Accordion — item with toggle. Compound (Tabs 패턴).
// 사용:
//   <Accordion>
//     <Accordion.Item id="a" title="A">…</Accordion.Item>
//     <Accordion.Item id="b" title="B">…</Accordion.Item>
//   </Accordion>
// 단일 open default (radio mode). multiple={true} 면 동시 다중 open.

import {
  createContext,
  useContext,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

import { Box } from "../primitives";
import { Icon } from "../atoms";
import { joinClass } from "../internal/joinClass";
import type { LayoutableProps } from "../resolvers/layout";

import {
  accordionCaret,
  accordionItem,
  accordionPanel,
  accordionRoot,
  accordionTrigger,
} from "./Accordion.css";

type AccordionContextValue = {
  isOpen: (id: string) => boolean;
  toggle: (id: string) => void;
};

const AccordionContext = createContext<AccordionContextValue | null>(null);

const useAccordion = () => {
  const ctx = useContext(AccordionContext);
  if (!ctx) throw new Error("Accordion.Item must be used inside <Accordion>.");
  return ctx;
};

export type AccordionProps = {
  // controlled: open id 들. uncontrolled 면 내부 state.
  value?: string[];
  onValueChange?: (value: string[]) => void;
  defaultValue?: string[];
  multiple?: boolean;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

const AccordionRoot = ({
  value: controlled,
  onValueChange,
  defaultValue,
  multiple = false,
  children,
  className,
  style,
  ...layoutRest
}: AccordionProps) => {
  const [internal, setInternal] = useState<string[]>(defaultValue ?? []);
  const isControlled = controlled !== undefined;
  const open = isControlled ? controlled : internal;

  const setOpen = (next: string[]) => {
    if (!isControlled) setInternal(next);
    onValueChange?.(next);
  };

  const isOpen = (id: string) => open.includes(id);
  const toggle = (id: string) => {
    if (multiple) {
      setOpen(open.includes(id) ? open.filter((x) => x !== id) : [...open, id]);
    } else {
      setOpen(open.includes(id) ? [] : [id]);
    }
  };

  return (
    <AccordionContext.Provider value={{ isOpen, toggle }}>
      <Box className={joinClass(accordionRoot, className)} style={style} {...layoutRest}>
        {children}
      </Box>
    </AccordionContext.Provider>
  );
};

export type AccordionItemProps = {
  id: string;
  title: ReactNode;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

const AccordionItem = ({ id, title, children, className, style }: AccordionItemProps) => {
  const { isOpen, toggle } = useAccordion();
  const open = isOpen(id);
  return (
    <Box className={joinClass(accordionItem, className)} style={style}>
      <Box
        as="button"
        type="button"
        aria-expanded={open}
        onClick={() => toggle(id)}
        className={joinClass("studio-ui-is-interactive", accordionTrigger)}
      >
        <Box as="span">{title}</Box>
        <Box as="span" aria-hidden="true" className={accordionCaret} data-open={open}>
          <Icon size="sm">
            <polyline points="6 9 12 15 18 9" />
          </Icon>
        </Box>
      </Box>
      {open && <Box className={accordionPanel}>{children}</Box>}
    </Box>
  );
};

export const Accordion = Object.assign(AccordionRoot, {
  Item: AccordionItem,
});
