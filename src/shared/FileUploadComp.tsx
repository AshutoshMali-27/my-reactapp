import React from "react";
import { FileInput } from "flowbite-react";

interface FileUploadCompProps {
  name: string;
  required?: boolean;
  error?: string;
  extraError?: string; // for additional error states like `errorfileupload`
  file: File | null;
  fileUrl: string;
  accept?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onRemove: () => void;
}

const FileUploadComp: React.FC<FileUploadCompProps> = ({
  name,
  required = false,
  error,
  extraError,
  file,
  fileUrl,
  accept = ".pdf,.jpg,.jpeg,.png",
  onChange,
  onRemove,
}) => {
  return (
    <div className="flex flex-col gap-2">
      {/* File input */}
      <FileInput
        name={name}
        required={required}
        accept={accept}
        onChange={onChange}
        color={error ? "failure" : "gray"}
      />

      {/* Validation errors */}
      {error && <p className="text-sm text-red-500">{error}</p>}
      {extraError && <p className="text-sm text-red-500">{extraError}</p>}

      {/* Preview & remove */}
      {file && (
        <div className="flex items-center gap-2">
          <p className="text-sm text-green-600">
            Selected: <strong>{file.name}</strong> →{" "}
            <a
              href={fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 underline"
            >
              Open
            </a>
          </p>

          {/* ❌ Remove button */}
          <span
            onClick={onRemove}
            className="cursor-pointer text-lg font-bold text-red-500 hover:text-red-700"
          >
            ❌
          </span>
        </div>
      )}
    </div>
  );
};

export default FileUploadComp;
