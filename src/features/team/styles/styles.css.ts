import { colors } from "@/shared/styles/colors.css";
import { flexColumn } from "@/shared/styles/grid-system.css";
import { radii } from "@/shared/styles/sizes.css";
import { style } from "@vanilla-extract/css";

export const container = style([flexColumn, { gap: "1rem" }]);

export const cardContainer = style([
  flexColumn,
  {
    gap: "8px",
    padding: "24px",

    background: "white",
    border: `1px solid ${colors.border}`,
    borderRadius: radii.xl,
    boxShadow: colors.shadowSm,
  },
]);
