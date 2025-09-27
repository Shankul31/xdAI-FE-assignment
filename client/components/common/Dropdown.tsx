import { TextField, MenuItem } from "@mui/material";

interface DropdownProps {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (e: any) => void;
  error?: boolean;
  helperText?: string;
  required?: boolean;
  size?: "small" | "medium";
}

const Dropdown = ({
  label,
  value,
  options,
  onChange,
  error,
  helperText,
  required,
  size,
}: DropdownProps) => {
  return (
    <TextField
      select
      fullWidth
      label={label}
      value={value}
      onChange={onChange}
      error={error}
      helperText={helperText}
      required={required}
      size={size}
    >
      {options.map((opt) => (
        <MenuItem key={opt.value} value={opt.value}>
          {opt.label}
        </MenuItem>
      ))}
    </TextField>
  );
};

export default Dropdown;
