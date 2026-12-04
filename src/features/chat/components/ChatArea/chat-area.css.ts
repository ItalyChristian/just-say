import { colors } from "@/shared/styles/colors.css";
import { flexCenter, flexColumnCenter } from "@/shared/styles/grid-system.css";
import { radii } from "@/shared/styles/sizes.css";
import { style } from "@vanilla-extract/css";

export const emptyState = style([
  flexColumnCenter,
  {
    flex: 1,

    padding: "48px",
    textAlign: "center",
    background: colors.offWhite,
  },
]);

export const emptyIcon = style([
  flexCenter,
  {
    width: "80px",
    height: "80px",

    marginBottom: "24px",

    color: colors.textMuted,

    border: `1px solid ${colors.border}`,
    borderRadius: radii.half,
    background: "white",
  },
]);

export const emptyTitle = style({
  color: colors.textDark,
  fontSize: "18px",
  fontWeight: 700,

  margin: 0,
  marginBottom: "8px",
});

export const emptyDescription = style({
  maxWidth: "400px",

  color: colors.textMuted,
  fontSize: "13px",
  lineHeight: 1.5,
  margin: 0,
});
