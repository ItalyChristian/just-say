import { colors } from "@/shared/styles/colors.css";
import { flexColumn } from "@/shared/styles/grid-system.css";
import { radii } from "@/shared/styles/sizes.css";
import { keyframes, style } from "@vanilla-extract/css";

const typingPulse = keyframes({
  "0%, 20%": { opacity: 0.25 },
  "50%": { opacity: 1 },
  "80%, 100%": { opacity: 0.25 },
});

export const header = style({
  width: "100%",

  display: "flex",
  flexDirection: "column",
  gap: "16px",
  padding: "24px 32px",

  background: "white",
  borderBottom: `1px solid ${colors.border}`,
});

export const titleRow = style({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  gap: "24px",
});

export const titleBlock = style([
  flexColumn,
  {
    minWidth: 0,

    gap: "8px",
  },
]);

export const badges = style({
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "8px",
});

export const ticketId = style({
  color: colors.textMuted,
  fontSize: "12px",
  fontWeight: 600,
  fontFamily: "monospace",
});

export const title = style({
  color: colors.textDark,
  fontSize: "1.5rem",
  fontWeight: 700,
  letterSpacing: "-0.5px",
  margin: 0,
});

export const typingIndicator = style({
  color: colors.primary,
  fontSize: "12px",
  fontWeight: 600,
  selectors: {
    "&::after": {
      content: '"..."',
      display: "inline-block",
      width: "18px",
      animation: `${typingPulse} 1.2s ease-in-out infinite`,
    },
  },
});

export const actions = style({
  display: "flex",
  gap: "12px",
  flexShrink: 0,
});

export const assumeButton = style({
  display: "inline-flex",
  alignItems: "center",
  gap: "8px",
  padding: "10px 16px",

  color: "white",
  fontSize: "13px",
  fontWeight: 600,

  borderRadius: radii.md,
  border: "none",
  background: colors.primary,

  cursor: "pointer",
  transition: "background 0.15s",
  ":hover": {
    background: colors.primaryHover,
  },
  ":disabled": {
    opacity: 0.6,
    cursor: "not-allowed",
  },
});

export const info = style({
  display: "flex",
  gap: "20px",
  flexWrap: "wrap",

  color: colors.textMuted,
  fontSize: "12px",
});

export const categoryInfo = style({
  display: "inline-flex",
  alignItems: "center",
  gap: "6px",

  color: colors.textMuted,
  fontSize: "12px",
});

export const categoryAction = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "8px",
});

export const categoryButton = style({
  display: "inline-flex",
  alignItems: "center",
  gap: "8px",
  padding: "8px 12px",

  color: colors.primary,
  fontSize: "13px",
  fontWeight: 600,

  border: `1px dashed ${colors.primary}`,
  borderRadius: radii.md,
  background: colors.primaryLight,

  cursor: "pointer",
  ":hover": {
    background: colors.primaryBorder,
  },
});

export const categoryPicker = style({
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "10px",
});

export const cancelCategoryButton = style({
  color: colors.textMuted,
  fontSize: "12px",

  border: "none",
  background: "transparent",

  cursor: "pointer",
  ":disabled": {
    cursor: "not-allowed",
    opacity: 0.6,
  },
});

export const categoryError = style({
  color: colors.dangerRed,
  fontSize: "12px",
});

export const infoItem = style({
  display: "inline-flex",
  alignItems: "center",
  gap: "6px",
});
