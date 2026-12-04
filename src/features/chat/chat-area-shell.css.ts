import { flexColumn } from "@/shared/styles/grid-system.css";
import { style } from "@vanilla-extract/css";

export const shell = style([
  flexColumn,
  {
    height: "100vh",

    overflow: "hidden",
  },
]);

export const toolbar = style({
  flexShrink: 0,
});

export const content = style({
  minHeight: 0,

  display: "flex",
  flex: 1,
  overflow: "hidden",
});
