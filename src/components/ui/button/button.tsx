import { forwardRef } from "react";
import { Loader2 } from "lucide-react";

import { cn } from "@/shared/lib/utils/cn.ts";

import type { ButtonProps } from "@/components";
import { buttonVariants } from "./buttons.styles.ts";

export const Button = forwardRef<
  HTMLButtonElement,
  ButtonProps
>(
  (
    {
      className,
      variant,
      size,
      loading,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          buttonVariants({
            variant,
            size,
          }),
          className
        )}
        {...props}
      >
        {loading && (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        )}

        {children}
      </button>
    );
  }
);

Button.displayName = "Button";