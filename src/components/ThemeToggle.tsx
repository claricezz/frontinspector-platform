import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

interface ThemeToggleProps {
    variant?: "ghost" | "outline" | "default";
    size?: "sm" | "icon" | "default";
}

export function ThemeToggle({ variant = "ghost", size = "icon" }: ThemeToggleProps) {
    const { theme, toggleTheme } = useTheme();

    const isLight = theme === "light";

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={isLight ? "Ativar modo escuro" : "Ativar modo claro"}
            title={isLight ? "Ativar modo escuro" : "Ativar modo claro"}
            className={[
                "inline-flex items-center justify-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                size === "icon" ? "h-9 w-9" : size === "sm" ? "h-8 w-8" : "h-10 w-10",
                variant === "ghost"
                    ? "text-muted-foreground hover:bg-accent hover:text-foreground"
                    : variant === "outline"
                        ? "border border-border bg-card text-foreground hover:bg-accent"
                        : "bg-primary text-primary-foreground hover:bg-primary/90",
            ].join(" ")}
        >
            <Sun className="h-[1.125rem] w-[1.125rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" aria-hidden />
            <Moon className="absolute h-[1.125rem] w-[1.125rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" aria-hidden />
        </button>
    );
}
