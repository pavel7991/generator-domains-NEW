import Input from "../../../shared/ui/Input.tsx";
import {forwardRef, type KeyboardEvent} from "react";

type Props = {
  value: string;
  onChange: (value: string) => void;
  onKeyDown?: (e: KeyboardEvent<HTMLInputElement>) => void;
  className?: string;
}

const BrandInput = forwardRef<HTMLInputElement, Props>(
  ({value, onChange, className, onKeyDown}, ref) => {
  return (
      <Input
        ref={ref}
        placeholder="Введите название бренда..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        className={className}
      />
  )
})
export default BrandInput
