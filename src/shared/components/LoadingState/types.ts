import { SpinnerProps } from "../Spinner/types";

export interface LoadingStateProps {
  label: string;
  size?: SpinnerProps["size"];
  centered?: boolean;
  className?: string;
}
