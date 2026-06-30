import type {ReactNode} from "react";

export type ComponentSize = "sm" | "md" | "lg";

export interface BaseUIProps {
    children?: ReactNode;
    className?: string;
}

export interface Disableable {
    disabled?: boolean;
}