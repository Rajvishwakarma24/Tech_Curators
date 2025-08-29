import React from "react";

interface FormFieldProps {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  type?: "text" | "email" | "password" | "textarea";
  rows?: number;
  id?: string; // ✅ accessibility
}

const FormField: React.FC<FormFieldProps> = ({
  label,
  placeholder,
  value,
  onChange,
  required = false,
  type = "text",
  rows = 3,
  id,
}) => {
  const fieldId = id || label.toLowerCase().replace(/\s+/g, "-"); // auto-generate id

  const baseClasses =
    "w-full px-4 py-2.5 border border-gray-300 rounded-lg " +
    "focus:ring-2 focus:ring-blue-500 focus:border-blue-500 " +
    "transition-colors duration-200 text-gray-900 placeholder-gray-500";

  return (
    <div>
      <label htmlFor={fieldId} className="block text-sm font-medium text-gray-700 mb-2">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      {type === "textarea" ? (
        <textarea
          id={fieldId}
          className={`${baseClasses} resize-none`}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          rows={rows}
        />
      ) : (
        <input
          id={fieldId}
          type={type}
          className={baseClasses}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
        />
      )}
    </div>
  );
};

export default FormField;
