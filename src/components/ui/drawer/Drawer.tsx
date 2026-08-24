import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";

import { cn } from "@/shared/lib/utils/cn";

type DrawerSide = "left" | "right" | "top" | "bottom";

interface DrawerContentProps extends React.ComponentPropsWithoutRef<
  typeof Dialog.Content
> {
  side?: DrawerSide;
}

const sideVariants: Record<DrawerSide, string> = {
  right: `
    inset-y-0 right-0
    h-full w-full max-w-sm
    border-l

    data-[state=open]:animate-in
    data-[state=closed]:animate-out

    data-[state=open]:slide-in-from-right
    data-[state=closed]:slide-out-to-right
    `,

  left: `
    inset-y-0 left-0
    h-full w-full max-w-sm
    border-r

    data-[state=open]:animate-in
    data-[state=closed]:animate-out

    data-[state=open]:slide-in-from-left
    data-[state=closed]:slide-out-to-left
    `,

  top: `
    inset-x-0 top-0

    data-[state=open]:animate-in
    data-[state=closed]:animate-out

    data-[state=open]:slide-in-from-top
    data-[state=closed]:slide-out-to-top
    `,

  bottom: `
    inset-x-0 bottom-0

    data-[state=open]:animate-in
    data-[state=closed]:animate-out

    data-[state=open]:slide-in-from-bottom
    data-[state=closed]:slide-out-to-bottom
    `,
};

export const Drawer = Dialog.Root;

export const DrawerTrigger = Dialog.Trigger;

export const DrawerClose = Dialog.Close;

export function DrawerOverlay({
  className,
}: React.ComponentPropsWithoutRef<typeof Dialog.Overlay>) {
  return (
    <Dialog.Overlay
      className={cn(
        `
    fixed inset-0 z-50
    bg-black/50
    backdrop-blur-sm

    data-[state=open]:animate-in
    data-[state=closed]:animate-out

    data-[state=open]:fade-in-0
    data-[state=closed]:fade-out-0

    duration-300
    `,
        className,
      )}
    />
  );
}

export function DrawerContent({
  side = "right",
  className,
  children,
  ...props
}: DrawerContentProps) {
  return (
    <Dialog.Portal>
      <DrawerOverlay />

      <Dialog.Content
        className={cn(
          `
          fixed z-50
          bg-background
          p-6
          shadow-2xl
          outline-none

          duration-500
          ease-[cubic-bezier(0.16,1,0.3,1)]
          `,
          sideVariants[side],
          className,
        )}
        {...props}
      >
        {children}

        <DrawerClose asChild>
          <button
            type="button"
            aria-label="Fechar menu"
            className="
              absolute
              right-4
              top-4
              rounded-md
              p-2
              hover:bg-muted
            "
          >
            <X className="h-5 w-5" />
          </button>
        </DrawerClose>
      </Dialog.Content>
    </Dialog.Portal>
  );
}
