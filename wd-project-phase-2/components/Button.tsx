/*
 * Name: Zara Qadri
 * Date: December 7, 2026
 * Description:
 * This component creates a reusable application button.
 * It accepts button properties and content through props.
 * It processes user interactions through button events.
 * It applies consistent Tailwind CSS styling.
 * The output is a reusable button for application pages.
 */

import { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({
    children,
    className = "",
    type = "button",
    ...props
}: ButtonProps) {
    return (
        <button
            {...props}
            type={type}
            className={`bg-cyan-700 px-5 py-2 text-sm text-white
                hover:bg-cyan-800 disabled:bg-gray-400
                disabled:cursor-not-allowed ${className}`}
        >
            {children}
        </button>
    );
}