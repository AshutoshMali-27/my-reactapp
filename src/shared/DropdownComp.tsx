import { Select } from "flowbite-react";
import React from "react";

interface Option {
  value: number | string;
  label: string;
}

interface DropdownCompProps {
  name: string;
  value: number | string;
  placeholder: string;
  options: Option[];
  error?: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const DropdownComp: React.FC<DropdownCompProps> = ({
  name,
  value,
  placeholder,
  options,
  error,
  onChange,
}) => {
  return (
    <div className="flex flex-col">
      <Select
        name={name}
        value={value}
        onChange={onChange}
        color={error ? "failure" : "gray"}
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </Select>

      {error && <span className="mt-1 text-sm text-red-500">{error}</span>}
    </div>
  );
};

export default DropdownComp;
