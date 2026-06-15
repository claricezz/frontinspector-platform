import { colors, typography } from "@/styles";

export const darkTheme = {
    colors: {
        brand: colors.blue[500],

        background: "#020617",

        surface: "#0F172A",

        textPrimary: "#FFFFFF",

        success: colors.green[500],

        warning: colors.amber[500],

        danger: colors.red[500],
    },

    typography,
} as const;