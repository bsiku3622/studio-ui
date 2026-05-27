export type InteractionState = {
  disabled?: boolean;
  loading?: boolean;
};

export const resolveInteractionClass = (state: InteractionState): string => {
  const parts: string[] = [];
  if (state.disabled) parts.push("studio-ui-interaction-disabled");
  if (state.loading) parts.push("studio-ui-interaction-loading");
  return parts.join(" ");
};
