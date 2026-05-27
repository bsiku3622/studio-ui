// Breadcrumb — crumbs + separator. items 배열 또는 children (compound).
// 형제: Breadcrumb (data, items array), Breadcrumb.Item (compound).

import type { CSSProperties, ReactNode } from "react";

import { Box } from "../primitives";
import { Link } from "../atoms";
import { joinClass } from "../internal/joinClass";
import type { LayoutableProps } from "../resolvers/layout";

import {
  breadcrumbCrumb,
  breadcrumbCurrent,
  breadcrumbRoot,
  breadcrumbSeparator,
} from "./Breadcrumb.css";

export type BreadcrumbItem = {
  label: ReactNode;
  href?: string;
  // current page (마지막). 표시만 다르고 link 미적용.
  current?: boolean;
};

export type BreadcrumbProps = {
  items: ReadonlyArray<BreadcrumbItem>;
  // separator 문자/노드. default "/"
  separator?: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

export const Breadcrumb = ({
  items,
  separator = "/",
  className,
  style,
  ...layoutRest
}: BreadcrumbProps) => (
  <Box
    as="nav"
    aria-label="Breadcrumb"
    className={joinClass(breadcrumbRoot, className)}
    style={style}
    {...layoutRest}
  >
    {items.map((item, i) => {
      const isLast = i === items.length - 1;
      const isCurrent = item.current ?? isLast;
      return (
        <Box as="span" key={i} className={breadcrumbCrumb}>
          {isCurrent ? (
            <Box as="span" className={breadcrumbCurrent} aria-current="page">
              {item.label}
            </Box>
          ) : item.href ? (
            <Link href={item.href} color="stone" underline="hover">
              {item.label}
            </Link>
          ) : (
            <Box as="span">{item.label}</Box>
          )}
          {!isLast && (
            <Box as="span" aria-hidden="true" className={breadcrumbSeparator}>
              {separator}
            </Box>
          )}
        </Box>
      );
    })}
  </Box>
);
