import { TextInput } from "flowbite-react";
import React from "react";

interface TextBoxCompProps {
  name: string;
  type?: string;
  value: string | number;
  placeholder?: string;
  required?: boolean;
  error?: string;
  readOnly?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
}

const TextBoxComp: React.FC<TextBoxCompProps> = ({
  name,
  type = "text",
  value,
  placeholder,
  required = false,
  error,
  readOnly = false,
  onChange,
  onKeyDown,
}) => {
  return (
    <div className="flex flex-col">
      <TextInput
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onKeyDown={onKeyDown}
        required={required}
        placeholder={placeholder}
        color={error ? "failure" : "gray"}
      />
      {error && <span className="mt-1 text-sm text-red-500">{error}</span>}
    </div>
  );
};

export default TextBoxComp;
