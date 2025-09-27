import { TextField, type TextFieldProps } from "@mui/material";

interface TextInputProps extends Omit<TextFieldProps, "label"> {
  label: string;
}

const TextInput = ({ label, ...props }: TextInputProps) => {
  return (
    <TextField
      fullWidth
      variant="outlined"
      margin="normal"
      label={label}
      {...props}
    />
  );
};

export default TextInput;
