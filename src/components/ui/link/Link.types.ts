import type {AnchorHTMLAttributes} from "react";

import type {
    BaseUIProps,
    ComponentSize,
    Disableable,
} from "../types";

export type LinkVariant =
    | "primary"
    | "secondary"
    | "ghost"
    | "underline";

interface BaseLinkProps
    extends BaseUIProps,
        Disableable,
        AnchorHTMLAttributes<HTMLAnchorElement> {
    variant?: LinkVariant;
    size?: ComponentSize;
}

export interface InternalLinkProps extends BaseLinkProps {
    to: string;
    href?: never;
}

export interface ExternalLinkProps extends BaseLinkProps {
    href: string;
    to?: never;
}

export type LinkProps =
    | InternalLinkProps
    | ExternalLinkProps;