import {forwardRef, type TextareaHTMLAttributes} from "react";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({className = '', ...props}, ref) => {
    return (
      <textarea
        ref={ref}
        {...props}
        className={`textarea ${className}`}
      />
    )
  }
)
export default Textarea
