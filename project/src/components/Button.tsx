interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  type?: 'button' | 'submit';
}

export default function Button({
  children,
  onClick,
  variant = 'primary',
  type = 'button'
}: ButtonProps) {
  const baseStyles = "px-6 py-3 rounded-lg font-medium transition-all duration-200";

  const variantStyles = {
    primary: "bg-[#5ED9EB] text-white hover:bg-[#4EC4D5] shadow-md hover:shadow-lg",
    secondary: "bg-white text-[#222222] border-2 border-[#5ED9EB] hover:bg-[#5ED9EB] hover:text-white"
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variantStyles[variant]}`}
    >
      {children}
    </button>
  );
}
