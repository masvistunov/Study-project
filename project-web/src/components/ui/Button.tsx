import  { type ReactNode } from 'react';

type ButtonVariant = "primary" | "secondary" | "outline";


interface ButtonProps {
    children: ReactNode;
    onClick?: () => void;
    disabled?: boolean;
    variant?: ButtonVariant;
  }

  const variants: Record<ButtonVariant, string> = {
    primary: "bg-orange-500 text-white hover:bg-orange-600",
    secondary: "bg-slate-100 text-slate-900 hover:bg-slate-200",
    outline: "border border-orange-500 text-orange-600 hover:bg-orange-50",
  };

function Button({children, disabled = false, onClick, variant = "primary", }: ButtonProps) {
    return (
        <button 
        onClick={onClick}
        disabled={disabled}
      className={`
        rounded-lg px-5 py-3 font-semibold
        transition-colors
        disabled:cursor-not-allowed disabled:opacity-50
        ${variants[variant]}
      `}
        >
            {children}
        </button >
    );
}

export default Button;