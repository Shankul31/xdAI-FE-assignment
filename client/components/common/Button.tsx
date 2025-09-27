import { Button as MUIButton } from "@mui/material";
import type { ButtonProps as MUIButtonProps } from "@mui/material";

export interface ButtonProps extends MUIButtonProps {
  label: string;
}

const Button: React.FC<ButtonProps> = ({ label, ...rest }) => {
  return <MUIButton {...rest}>{label}</MUIButton>;
};

export default Button;
