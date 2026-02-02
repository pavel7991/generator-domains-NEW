import type {TextareaHTMLAttributes} from "react";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>

const Textarea = ({className = '', ...props} : TextareaProps) => {
  return (
    <textarea
      {...props}
      className={`textarea ${className}`}
    />
  )
}
export default Textarea
