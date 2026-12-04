import { colors } from "@/shared/styles/colors.css";
import { radii } from "@/shared/styles/sizes.css";
import { style } from "@vanilla-extract/css";

export const container = style({
  maxWidth: "760px",
  margin: "0 auto",
});

export const form = style({
  display: "flex",
  flexDirection: "column",
  gap: "24px",
  padding: "28px",
  border: `1px solid ${colors.border}`,
  borderRadius: radii.lg,
  background: "white",
  boxShadow: colors.shadowSm,
});

export const intro = style({
  display: "flex",
  flexDirection: "column",
  gap: "8px",
});

export const heading = style({
  margin: 0,
  color: colors.textDark,
  fontSize: "20px",
  fontWeight: 700,
});

export const description = style({
  margin: 0,
  color: colors.textMuted,
  fontSize: "14px",
  lineHeight: 1.6,
});

export const fields = style({
  display: "flex",
  flexDirection: "column",
  gap: "20px",
});

export const field = style({
  display: "flex",
  flexDirection: "column",
  gap: "8px",
});

export const requiredMark = style({
  color: colors.dangerRed,
  marginLeft: "2px",
});

export const optionalMark = style({
  color: colors.textMuted,
  fontSize: "12px",
  fontWeight: 400,
  marginLeft: "4px",
});

export const descriptionMeta = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "12px",
});

export const hint = style({
  color: colors.textMuted,
  fontSize: "12px",
});

export const counter = style({
  marginLeft: "auto",
  color: colors.textMuted,
  fontSize: "12px",
});

export const error = style({
  margin: 0,
  color: colors.dangerRed,
  fontSize: "13px",
});

export const actions = style({
  display: "flex",
  justifyContent: "flex-end",
});

export const submitButton = style({
  display: "inline-flex",
  alignItems: "center",
  gap: "8px",
});
