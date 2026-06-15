import { colors, typography } from "@/styles";

export const lightTheme = {
    colors: {
        brand: colors.blue[500],

        background: colors.slate[50],

        surface: "#FFFFFF",

        textPrimary: colors.slate[900],

        success: colors.green[500],

        warning: colors.amber[500],

        danger: colors.red[500],
    },

    typography,
} as const;