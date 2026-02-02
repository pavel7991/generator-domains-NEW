type ButtonProps = {
  text: string;
  onClick: () => void;
  className?: string;
}

const Button = ({text, onClick, className}: ButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={`btn ${className}`}>
      {text}
    </button>
  )
}
export default Button
