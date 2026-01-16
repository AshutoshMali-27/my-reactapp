export interface SubmitButtonProps {
  onClick: () => void;
  loading?: boolean;
  label?: string;
  loadingLabel?: string;
  color?: "green" | "blue" | "red"; // You can extend this
  disabled?: boolean;
}
