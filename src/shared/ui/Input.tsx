import type {InputHTMLAttributes} from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement>

const Input = ({ className, ...props } : InputProps) => {
  return (
    <input
     {...props}
     className={`input ${className}`}
    />
  )
}
export default Input
