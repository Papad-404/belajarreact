export default function FilterSelect({
  label,
  options = [],
  value,
  defaultValue,
  placeholder,
  disabled = false,
  className = "",
  onChange,
}) {
  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-gray-600 dark:text-gray-300 whitespace-nowrap">
          {label}
        </label>
      )}

      <select
        className="base-select"
        disabled={disabled}
        {...(value !== undefined ? { value } : { defaultValue })}
        onChange={(e) => onChange?.(e.target.value)}
      >
        {placeholder && (
          <option value="" disabled={value !== undefined}>
            {placeholder}
          </option>
        )}

        {options.map((option, index) => {
          const optLabel = typeof option === "object" ? option.label : option;
          const optValue = typeof option === "object" ? option.value : option;
          const optDisabled = typeof option === "object" ? Boolean(option.disabled) : false;

          return (
            <option
              key={`${optValue}-${index}`}
              value={optValue}
              disabled={optDisabled}
            >
              {optLabel}
            </option>
          );
        })}
      </select>
    </div>
  );
}