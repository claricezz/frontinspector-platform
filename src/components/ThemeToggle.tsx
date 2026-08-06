import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

interface ThemeToggleProps {
  variant?: "ghost" | "outline" | "default";
  size?: "sm" | "icon" | "default";
}

export function ThemeToggle({
  variant = "ghost",
  size = "icon",
}: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();

  const isLight = theme === "light";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "Ativar modo escuro" : "Ativar modo claro"}
      title={isLight ? "Ativar modo escuro" : "Ativar modo claro"}
      className={[
        "relative inline-flex items-center justify-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        size === "icon"
          ? "h-9 w-9"
          : size === "sm"
          ? "h-8 w-8"
          : "h-10 w-10",
        variant === "ghost"
          ? "cursor-pointer text-muted-foreground hover:text-brand"
          : variant === "outline"
          ? "border border-border bg-card text-foreground hover:bg-accent"
          : "bg-primary text-primary-foreground hover:bg-primary/90",
      ].join(" ")}
    >
      <Sun
        aria-hidden
        className={[
          "absolute h-[18px] w-[18px] transition-all duration-300",
          isLight
            ? "rotate-0 scale-100 opacity-100"
            : "-rotate-90 scale-0 opacity-0",
        ].join(" ")}
      />

      <Moon
        aria-hidden
        className={[
          "absolute h-[18px] w-[18px] transition-all duration-300",
          isLight
            ? "rotate-90 scale-0 opacity-0"
            : "rotate-0 scale-100 opacity-100",
        ].join(" ")}
      />
    </button>
  );
}