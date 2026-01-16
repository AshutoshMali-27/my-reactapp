// components/PopupService.tsx
import Swal, { SweetAlertIcon } from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);

type PopupType = "success" | "error" | "alert" | "file" | "custom" | "submit";

interface PopupOptions {
  type: PopupType;
  title: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  showCancel?: boolean;
  onConfirm?: (value?: any) => void;
  onCancel?: () => void;
}

export const showPopup = async (options: PopupOptions) => {
  let icon: SweetAlertIcon | undefined;
  let confirmButtonColor = "#3085d6"; // default blue
  const cancelButtonColor = "#6b7280"; // gray

  switch (options.type) {
    case "success":
    case "submit":
      icon = "success";
      confirmButtonColor = "#10b981"; // green
      break;
    case "error":
      icon = "error";
      confirmButtonColor = "#e3342f"; // red
      break;
    case "alert":
      icon = "warning";
      confirmButtonColor = "#f59e0b"; // orange
      break;
    case "file":
      icon = undefined; // we'll show input instead
      confirmButtonColor = "#3b82f6"; // blue
      break;
    case "custom":
      icon = undefined; // for React content
      confirmButtonColor = "#6366f1"; // indigo
      break;
  }

  const result = await MySwal.fire({
    title: options.title,
    text: options.message,
    icon,
    showCancelButton: options.showCancel ?? false,
    confirmButtonText: options.confirmText ?? "OK",
    cancelButtonText: options.cancelText ?? "Cancel",
    confirmButtonColor,
    cancelButtonColor,
    input: options.type === "file" ? "file" : undefined,
    inputAttributes:
      options.type === "file" ? { accept: ".jpg,.png,.pdf,.docx" } : undefined,
    html: options.type === "custom" ? options.message : undefined,
  });

  if (result.isConfirmed && options.onConfirm) {
    options.onConfirm(result.value);
  } else if (result.dismiss && options.onCancel) {
    options.onCancel();
  }
};
