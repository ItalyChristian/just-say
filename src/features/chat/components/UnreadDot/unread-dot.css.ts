import { colors } from "@/shared/styles/colors.css";
import { radii } from "@/shared/styles/sizes.css";
import { keyframes, style } from "@vanilla-extract/css";

const pulse = keyframes({
  "0%": { boxShadow: `0 0 0 0 ${colors.dangerRed}66` },
  "70%": { boxShadow: `0 0 0 6px ${colors.dangerRed}00` },
  "100%": { boxShadow: `0 0 0 0 ${colors.dangerRed}00` },
});

export const dot = style({
  width: "8px",
  height: "8px",
  display: "inline-block",
  flexShrink: 0,

  borderRadius: radii.half,
  backgroundColor: colors.dangerRed,
  animation: `${pulse} 1.5s infinite`,
});
