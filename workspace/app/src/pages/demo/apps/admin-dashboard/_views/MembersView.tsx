// Members — 팀 테이블 + 초대 Modal + 역할 변경.

import { useState } from "react";

import {
  Avatar,
  Badge,
  Button,
  Card,
  DataTable,
  Field,
  Inline,
  Label,
  Modal,
  Select,
  Stack,
  Tag,
  Text,
} from "@studio-baeks/studio-ui";

import { ViewHeader } from "../_parts/ViewHeader";
import { MEMBERS, type Member } from "../_data";

export const MembersView = ({
  onToast,
}: {
  onToast: (msg: string, status?: "success" | "info") => void;
}) => {
  const [members, setMembers] = useState<Member[]>(MEMBERS);
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Member["role"]>("Editor");

  const invite = () => {
    if (!email.includes("@")) {
      onToast("올바른 이메일을 입력하세요", "info");
      return;
    }
    setMembers((p) => [
      ...p,
      {
        id: `m${p.length + 1}`,
        name: email.split("@")[0]!,
        email,
        role,
        status: "invited",
        lastActive: "—",
      },
    ]);
    onToast(`${email} 을(를) 초대했습니다`, "success");
    setEmail("");
    setOpen(false);
  };

  return (
    <Stack gap="md">
      <ViewHeader
        crumbs={["Account", "Members"]}
        title="멤버"
        subtitle={`${members.length}명 · ${members.filter((m) => m.status === "invited").length}명 초대 대기`}
        actions={
          <Button color="primary" onClick={() => setOpen(true)}>
            + 멤버 초대
          </Button>
        }
      />

      <Card padding="sm">
        <DataTable<Member>
          rowKey={(r) => r.id}
          data={members}
          columns={[
            {
              key: "name",
              header: "멤버",
              render: (r) => (
                <Inline gap="sm" align="center">
                  <Avatar size="sm">{r.name.slice(0, 1)}</Avatar>
                  <Stack gap="xs">
                    <Text variant="caption" weight="medium">{r.name}</Text>
                    <Text variant="caption" muted>{r.email}</Text>
                  </Stack>
                </Inline>
              ),
            },
            {
              key: "role",
              header: "역할",
              render: (r) =>
                r.role === "Owner" ? (
                  <Tag size="xs" color="primary" variant="tonal">{r.role}</Tag>
                ) : (
                  <Select
                    size="sm"
                    value={r.role}
                    onValueChange={(v) => {
                      setMembers((p) =>
                        p.map((m) => (m.id === r.id ? { ...m, role: v as Member["role"] } : m)),
                      );
                      onToast(`${r.name} → ${v}`, "info");
                    }}
                    options={[
                      { value: "Admin", label: "Admin" },
                      { value: "Editor", label: "Editor" },
                      { value: "Viewer", label: "Viewer" },
                    ]}
                  />
                ),
            },
            { key: "lastActive", header: "최근 활동" },
            {
              key: "status",
              header: "상태",
              render: (r) => (
                <Badge color={r.status === "active" ? "sage" : "mustard"} variant="plain">
                  {r.status}
                </Badge>
              ),
            },
            {
              key: "x",
              header: "",
              align: "right",
              render: (r) =>
                r.role === "Owner" ? null : (
                  <Button
                    color="rust"
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setMembers((p) => p.filter((m) => m.id !== r.id));
                      onToast(`${r.name} 을(를) 제거했습니다`, "success");
                    }}
                  >
                    제거
                  </Button>
                ),
            },
          ]}
        />
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="멤버 초대">
        <Modal.Body>
          <Stack gap="sm">
            <Stack gap="xs">
              <Label htmlFor="inv-email">이메일</Label>
              <Field
                id="inv-email"
                type="email"
                placeholder="teammate@studio.dev"
                value={email}
                onChange={(e) => setEmail((e.target as HTMLInputElement).value)}
              />
            </Stack>
            <Stack gap="xs">
              <Label htmlFor="inv-role">역할</Label>
              <Select
                value={role}
                onValueChange={(v) => setRole(v as Member["role"])}
                options={[
                  { value: "Admin", label: "Admin — 전체 관리" },
                  { value: "Editor", label: "Editor — 편집" },
                  { value: "Viewer", label: "Viewer — 읽기" },
                ]}
              />
            </Stack>
          </Stack>
        </Modal.Body>
        <Modal.Footer>
          <Inline gap="sm" justify="end">
            <Button color="stone" variant="ghost" onClick={() => setOpen(false)}>
              취소
            </Button>
            <Button color="primary" onClick={invite}>
              초대 보내기
            </Button>
          </Inline>
        </Modal.Footer>
      </Modal>
    </Stack>
  );
};
