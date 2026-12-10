import { ButtonStyles } from "./styles";

export default function Button({
  variant = "secondary",
  type = "button",
  children,
  ...props
}) {
  return (
    <ButtonStyles $variant={variant} type={type} {...props}>
      {children}
    </ButtonStyles>
  );
}
