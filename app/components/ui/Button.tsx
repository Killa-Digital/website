import Link from "next/link";
import React from "react";

interface ButtonProps {
    children: React.ReactNode;
    href?: string;
    onClick?: () => void;
    variant?: "solid-white" | "outline-white" | "solid-dark" | "outline-dark";
    className?: string;
    type?: "button" | "submit";
}

export function Button({
                           children,
                           href,
                           onClick,
                           variant = "solid-dark",
                           className = "",
                           type = "button",
                       }: ButtonProps) {
    const baseStyles =
        "inline-flex items-center justify-center rounded-none px-7 py-4 text-xs font-mono font-semibold uppercase tracking-widest transition-all duration-200 focus:outline-none";

    const variants = {
        "solid-white":
            "bg-white text-slate-950 hover:bg-slate-200 border border-white",
        "outline-white":
            "border border-white/40 text-white hover:border-white hover:bg-white/10",
        "solid-dark":
            "bg-slate-950 text-white hover:bg-slate-800 border border-slate-950",
        "outline-dark":
            "border-2 border-slate-950 text-slate-950 hover:bg-slate-950 hover:text-white",
    };

    const classes = `${baseStyles} ${variants[variant]} ${className}`;

    if (href) {
        return (
            <Link href={href} className={classes}>
                {children}
            </Link>
        );
    }

    return (
        <button type={type} onClick={onClick} className={classes}>
            {children}
        </button>
    );
}