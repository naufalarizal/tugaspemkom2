interface ButtonProps {
  title: string;
  variant?: "primary" | "outline";
  onClick?: () => void;
}

const Button = ({ title, variant = "primary", onClick }: ButtonProps) => {
  const baseStyle = "px-5 py-2 rounded-md font-medium text-sm";
  const styles = {
    primary: `${baseStyle} bg-orange-600 text-white hover:bg-orange-700`,
    outline: `${baseStyle} border border-orange-600 text-orange-600`,
  };

  return (
    <button className={styles[variant]} onClick={onClick}>
      {title}
    </button>
  );
};

export default Button;