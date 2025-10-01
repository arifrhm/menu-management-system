interface MenuDropdownProps {
  value: string;
  options: Array<{ value: string; label: string }>;
  placeholder?: string;
  className?: string;
}

export function MenuDropdown({ 
  value, 
  options, 
  placeholder = "Select menu...",
  className 
}: MenuDropdownProps) {
  return (
    <div className={className}>
      <select 
        className="w-full bg-input border-border border rounded-lg px-3 py-2.5 text-sm text-foreground focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
        defaultValue={value}
      >
        <option value="" disabled>{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
