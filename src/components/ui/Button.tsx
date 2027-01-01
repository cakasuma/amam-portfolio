import { forwardRef, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "cta" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      disabled,
      loading,
      children,
      ...props
    },
    ref
  ) => {
    // Focus rings read `--ring`, so they follow the theme instead of carrying
    // a hardcoded brand colour.
    const variants = {
      primary:
        "bg-button-bg text-button-text hover:bg-button-bg-hover border-2 border-transparent focus-visible:shadow-[0_0_0_3px_var(--ring)]",
      secondary:
        "bg-secondary text-secondary-foreground hover:bg-secondary/90 border-2 border-transparent focus-visible:shadow-[0_0_0_3px_var(--ring)]",
      cta: "bg-button-cta-bg text-primary-foreground hover:bg-button-cta-hover border-2 border-transparent shadow-[0_10px_30px_-12px_var(--primary)] hover:-translate-y-0.5 focus-visible:shadow-[0_0_0_3px_var(--ring)]",
      outline:
        "border-2 border-border bg-transparent text-foreground hover:bg-accent hover:border-secondary focus-visible:shadow-[0_0_0_3px_var(--ring)]",
      ghost:
        "bg-transparent text-foreground hover:bg-accent border-2 border-transparent focus-visible:shadow-[0_0_0_3px_var(--ring)]",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-4 py-2 text-base",
      lg: "px-7 py-3 text-base md:text-lg",
    };

    return (
      <button
        ref={ref}
        className={
          cn(
            "cursor-pointer inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus:outline-none disabled:opacity-50 disabled:pointer-events-none active:scale-95",
            variants[variant],
            sizes[size],
            className
          ) + " border-runner"
        }
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <>
            <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full mr-2 animate-spin" />
            Loading...
          </>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
