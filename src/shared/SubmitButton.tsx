import React from "react";
import type { SubmitButtonProps } from "./commonmodels";

const colorClasses: Record<string, string> = {
  green: "bg-green-600 hover:bg-green-700 disabled:bg-green-400",
  blue: "bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400",
  red: "bg-red-600 hover:bg-red-700 disabled:bg-red-400",
};

const SubmitButton: React.FC<SubmitButtonProps> = ({
  onClick,
  loading = false,
  label = "Submit",
  loadingLabel = "Saving...",
  color = "green",
  disabled = false,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={loading || disabled}
      className={`flex items-center justify-center gap-2 rounded-lg px-6 py-2 font-semibold text-white transition-colors duration-200 ease-in-out ${
        colorClasses[color]
      } ${loading ? "cursor-not-allowed" : ""}`}
    >
      {loading ? (
        <>
          <svg
            className="h-5 w-5 animate-spin text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z"
            ></path>
          </svg>
          {loadingLabel}
        </>
      ) : (
        label
      )}
    </button>
  );
};

export default SubmitButton;
