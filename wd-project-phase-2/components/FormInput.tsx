/*
 * Name: Zara Qadri
 * Date: December 7, 2026
 * Description:
 * This component displays a reusable form input.
 * It accepts labels, input properties and error messages.
 * It receives information entered by the user.
 * It applies consistent styling and displays validation errors.
 * The output is a reusable input field for application forms.
 */

import { InputHTMLAttributes } from "react";

interface FormInputProps
    extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
}

export default function FormInput({
    label,
    error,
    className = "",
    ...props
}: FormInputProps) {
    return (
        <label className="block">
            <span className="mb-2 block text-sm font-medium">
                {label}
            </span>

            <input
                {...props}
                aria-invalid={!!error}
                className={`w-full border px-3 py-2
                    focus:border-cyan-700 focus:outline-none
                    ${error ? "border-red-500" : "border-gray-300"}
                    ${className}`}
            />

            {error && (
                <p className="mt-1 text-sm text-red-600">
                    {error}
                </p>
            )}
        </label>
    );
}