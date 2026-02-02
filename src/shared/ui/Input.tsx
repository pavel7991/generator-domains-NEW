import {forwardRef, type InputHTMLAttributes} from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement>

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
       {...props}
       className={`input ${className}`}
      />
    )
  }
)
export default Input
