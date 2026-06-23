import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  [
    "inline-flex",
    "items-center",
    "justify-center",
    "rounded-md",
    "font-medium",
    "transition-colors",
    "focus-visible:outline-none",
    "focus-visible:ring-2",
    "disabled:pointer-events-none",
    "disabled:opacity-50",
    "cursor-pointer",
  ],
  {
    variants: {
      variant: {
        primary:
          "bg-brand text-white hover:bg-brand-hover",

        secondary:
          "bg-secondary text-foreground hover:bg-slate-200",

        outline:
          "border border-slate-300 hover:bg-slate-50",

        ghost:
          "hover:bg-slate-100",

        danger:
          "bg-red-600 text-white hover:bg-red-700",
      },

      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-4",
        lg: "h-12 px-6",
      },
    },

    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);