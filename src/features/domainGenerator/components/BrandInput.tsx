import Input from "../../../shared/ui/Input.tsx";
import type { KeyboardEvent } from "react";

type Props = {
  value: string;
  onChange: (value: string) => void;
  onKeyDown?: (e: KeyboardEvent<HTMLInputElement>) => void;
  className?: string;
}

const BrandInput = ({value, onChange, className, onKeyDown} : Props) => {
  return (
      <Input
        placeholder="Введите название бренда..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        className={className}
      />
  )
}
export default BrandInput
