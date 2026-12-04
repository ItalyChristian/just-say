import { colors } from "@/shared/styles/colors.css";
import { flexCenter, flexColumn } from "@/shared/styles/grid-system.css";
import { radii } from "@/shared/styles/sizes.css";
import { style } from "@vanilla-extract/css";

export const container = style({ position: "relative" });

export const bellButton = style([
  flexCenter,
  {
    padding: "8px",
    position: "relative",

    color: colors.textDark,
    background: "transparent",
    border: "none",
    borderRadius: radii.md,
    cursor: "pointer",

    ":hover": { backgroundColor: colors.offWhite },
  },
]);

export const badge = style([
  flexCenter,
  {
    minWidth: "16px",
    height: "16px",

    padding: "0 4px",
    position: "absolute",
    top: "2px",
    right: "2px",

    color: "white",
    fontSize: "10px",
    fontWeight: 700,
    background: colors.dangerRed,
    border: "2px solid white",
    borderRadius: radii.full,
  },
]);

export const overlay = style({
  position: "fixed",
  inset: 0,
  zIndex: 99,
});

export const panel = style([
  flexColumn,
  {
    width: "380px",
    maxHeight: "500px",

    position: "absolute",
    top: "calc(100% + 8px)",
    right: 0,

    background: "white",
    boxShadow: "0 10px 40px rgba(0,0,0,0.12)",
    border: `1px solid ${colors.border}`,
    borderRadius: radii.lg,

    overflow: "hidden",
    zIndex: 100,
  },
]);

export const header = style({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "16px 20px",

  borderBottom: `1px solid ${colors.border}`,
});

export const title = style({ fontSize: "15px", fontWeight: 700 });

export const markAll = style({
  color: colors.primary,
  fontSize: "12px",
  fontWeight: 600,
  background: "transparent",
  border: "none",
  cursor: "pointer",
});

export const list = style({ overflowY: "auto", flex: 1 });

export const item = style({
  width: "100%",

  display: "flex",
  gap: "12px",
  padding: "14px 20px",
  position: "relative",

  textAlign: "left",
  fontFamily: "inherit",

  background: "white",
  border: "none",
  borderBottom: `1px solid ${colors.border}`,

  cursor: "pointer",

  ":hover": { backgroundColor: colors.offWhite },
});

export const unread = style({ backgroundColor: "#f0f7ff" });

export const icon = style([
  flexCenter,
  {
    width: "36px",
    height: "36px",
    flexShrink: 0,

    borderRadius: "10px",
  },
]);

export const message = style({ background: "#dbeafe", color: "#1e40af" });
export const status = style({ background: "#d1fae5", color: "#065f46" });

export const content = style({ flex: 1, minWidth: 0 });

export const itemTitle = style({
  color: colors.textDark,
  fontSize: "13px",
  fontWeight: 600,

  marginBottom: "2px",
});

export const itemBody = style({
  display: "-webkit-box",
  marginBottom: "4px",
  color: colors.textMuted,
  fontSize: "12px",
  lineHeight: 1.4,

  overflow: "hidden",

  WebkitLineClamp: 2,
  WebkitBoxOrient: "vertical",
});

export const itemMeta = style({
  color: colors.textMuted,
  fontSize: "11px",
  fontFamily: "monospace",
});

export const dot = style({
  width: "8px",
  height: "8px",
  position: "absolute",
  top: "18px",
  right: "16px",

  background: colors.primary,
  borderRadius: radii.half,
});

export const empty = style({
  padding: "40px 20px",
  textAlign: "center",
  color: colors.textMuted,
  fontSize: "13px",
});
