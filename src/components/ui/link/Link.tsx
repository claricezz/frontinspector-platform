import clsx from "clsx";

import styles from "./Link.module.scss";

import type {LinkProps} from "./Link.types";

export function Link({
                         children,
                         variant = "primary",
                         size = "md",
                         disabled = false,
                         className,
                         ...props
                     }: LinkProps) {
    const classes = clsx(
        styles.link,
        styles[variant],
        styles[size],
        disabled && styles.disabled,
        className
    );

    if ("href" in props) {
        return (
            <a
                {...props}
                className={classes}
                aria-disabled={disabled}
                onClick={(event) => {
                    if (disabled) {
                        event.preventDefault();
                    }

                    props.onClick?.(event);
                }}
            >
                {children}
            </a>
        );
    }

    return (
        <a
            href={props.to}
            className={classes}
            aria-disabled={disabled}
            onClick={(event) => {
                if (disabled) {
                    event.preventDefault();
                }
            }}
        >
            {children}
        </a>
    );
}