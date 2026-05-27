// NotificationCenter — Drawer + notification list. (right-side drawer 가 자연스럽지만 prop 으로 자유.)
// notifications 배열 기반. unread highlight, click 시 onItemClick.

import type { CSSProperties, ReactNode } from "react";

import { Box, Stack, Text } from "../primitives";
import { Avatar } from "../atoms";
import type { DrawerSide } from "./Drawer";
import { Drawer } from "./Drawer";

import {
  notificationEmpty,
  notificationItem,
  notificationItemBody,
  notificationTime,
} from "./NotificationCenter.css";

export type NotificationItem = {
  id: string;
  title: ReactNode;
  description?: ReactNode;
  time?: ReactNode;
  // avatar (사용자 알림) 또는 icon (시스템 알림)
  avatar?: ReactNode;
  unread?: boolean;
};

export type NotificationCenterProps = {
  open: boolean;
  onClose: () => void;
  notifications: ReadonlyArray<NotificationItem>;
  onItemClick?: (id: string) => void;
  title?: ReactNode;
  side?: DrawerSide;
  emptyMessage?: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export const NotificationCenter = ({
  open,
  onClose,
  notifications,
  onItemClick,
  title = "Notifications",
  side = "right",
  emptyMessage = "No notifications",
  className,
  style,
}: NotificationCenterProps) => (
  <Drawer
    open={open}
    onClose={onClose}
    title={title}
    side={side}
    className={className}
    style={style}
  >
    <Drawer.Body>
      {notifications.length === 0 ? (
        <Box className={notificationEmpty}>{emptyMessage}</Box>
      ) : (
        <Stack gap="xs">
          {notifications.map((n) => (
            <Box
              as="button"
              type="button"
              key={n.id}
              data-unread={n.unread}
              onClick={() => onItemClick?.(n.id)}
              className={notificationItem}
            >
              {n.avatar ?? <Avatar size="md" />}
              <Box className={notificationItemBody}>
                <Stack gap="xs">
                  <Text variant="body" weight="semibold">
                    {n.title}
                  </Text>
                  {n.description && <Text variant="caption" muted>{n.description}</Text>}
                  {n.time && <Box className={notificationTime}>{n.time}</Box>}
                </Stack>
              </Box>
            </Box>
          ))}
        </Stack>
      )}
    </Drawer.Body>
  </Drawer>
);
