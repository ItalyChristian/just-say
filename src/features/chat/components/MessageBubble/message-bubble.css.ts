import { colors } from "@/shared/styles/colors.css";
import { flexCenter, flexColumn } from "@/shared/styles/grid-system.css";
import { radii } from "@/shared/styles/sizes.css";
import { style } from "@vanilla-extract/css";

export const row = style({
  maxWidth: "85%",

  display: "flex",
  alignItems: "flex-start",
  gap: "12px",
});

export const rowOwn = style({
  flexDirection: "row-reverse",
  marginLeft: "auto",
});

export const rowInternal = style({
  selectors: {
    "&::before": {
      content: "none",
    },
  },
});

export const avatar = style([
  flexCenter,
  {
    width: "36px",
    height: "36px",

    flexShrink: 0,

    color: colors.status.info.text,
    fontWeight: 600,
    fontSize: "0.85rem",
    background: colors.status.info.bg,
    borderRadius: radii.half,
  },
]);

export const content = style([
  flexColumn,
  {
    gap: "4px",
    minWidth: 0,
  },
]);

export const meta = style({
  display: "flex",
  alignItems: "center",
  gap: "8px",

  color: colors.textMuted,
  fontSize: "12px",
});

export const author = style({
  color: colors.textDark,
  fontWeight: 600,
});

export const time = style({
  color: colors.textMuted,
  fontSize: "11px",
});

export const internalBadge = style({
  display: "inline-flex",
  alignItems: "center",
  gap: "4px",
  padding: "1px 6px",

  color: colors.status.warning.text,
  fontSize: "10px",
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: "0.02em",

  borderRadius: radii.full,
  background: colors.status.warning.bg,
});

export const bubble = style({
  padding: "12px 16px",

  color: colors.textDark,
  fontSize: "14px",
  lineHeight: 1.5,

  borderRadius: radii.lg,
  background: "white",
  border: `1px solid ${colors.border}`,

  selectors: {
    [`${rowOwn} &`]: {
      background: colors.primaryLight,
      borderColor: colors.primaryBorder,
    },
    [`${rowInternal} &`]: {
      background: "#FFFBEB",
      borderColor: colors.status.warning.border,
      borderStyle: "dashed",
    },
  },
});

export const text = style({
  margin: 0,
  whiteSpace: "pre-wrap",
  wordBreak: "break-word",
});
