import * as styles from "./styles.css";

export interface SpinnerProps {
  size?: keyof typeof styles.sizes;
  centered?: boolean;
  label?: string;
  color?: string;
  className?: string;
}
