import type { ButtonHTMLAttributes } from "react";

import type {
    BaseUIProps,
    ComponentSize,
} from "../types";

export type ButtonVariant =
    | "primary"
    | "secondary"
    | "outline"
    | "ghost"
    | "danger";

export interface ButtonProps
    extends ButtonHTMLAttributes<HTMLButtonElement>,
        BaseUIProps {
    variant?: ButtonVariant;
    size?: ComponentSize;
    loading?: boolean;
}