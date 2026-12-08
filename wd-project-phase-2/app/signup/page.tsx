/*
 * Name: Roselle Blanco
 * Date: December 7, 2026
 * Description:
 * This page allows new customers to create an account for the electronics store.
 * It accepts the user's full name, email address, and password through a registration form.
 * The information is processed using Supabase Authentication to create a new user account.
 * The user's name is also stored as metadata so a profile can be created in the database.
 * The output is either a successful account creation message or an authentication error message.
 */
"use client";

import {
    FormEvent,
    useState,
} from "react";

import Link from "next/link";

import { createClient }
    from "../../lib/supabase/client";


export default function SignupPage() {

    const supabase =
        createClient();


    const [fullName, setFullName] =
        useState("");

    const [email, setEmail] =
        useState("");

    const [password, setPassword] =
        useState("");

    const [error, setError] =
        useState("");

    const [message, setMessage] =
        useState("");

    const [loading, setLoading] =
        useState(false);


    async function handleSignup(
        event: FormEvent<HTMLFormElement>
    ) {

        event.preventDefault();

        setError("");
        setMessage("");
        setLoading(true);


        const {
            data,
            error,
        } =
            await supabase.auth.signUp({

                email,

                password,

                options: {

                    data: {
                        full_name: fullName,
                    },

                },

            });


        if (error) {

            setError(error.message);

            setLoading(false);

            return;

        }


        if (data.session) {

            setMessage(
                "Account created successfully."
            );

        } else {

            setMessage(
                "Account created. Check your email if confirmation is required."
            );

        }


        setLoading(false);
    }


    return (

        <main className="max-w-md mx-auto p-8">

            <h1 className="text-3xl font-bold mb-6">
                Create Account
            </h1>


            <form
                onSubmit={handleSignup}
                className="space-y-4"
            >

                <div>

                    <label>
                        Full Name
                    </label>

                    <input
                        type="text"
                        value={fullName}
                        onChange={(event) =>
                            setFullName(
                                event.target.value
                            )
                        }
                        required
                        className="w-full border p-2 rounded"
                    />

                </div>


                <div>

                    <label>
                        Email
                    </label>

                    <input
                        type="email"
                        value={email}
                        onChange={(event) =>
                            setEmail(
                                event.target.value
                            )
                        }
                        required
                        className="w-full border p-2 rounded"
                    />

                </div>


                <div>

                    <label>
                        Password
                    </label>

                    <input
                        type="password"
                        value={password}
                        onChange={(event) =>
                            setPassword(
                                event.target.value
                            )
                        }
                        minLength={6}
                        required
                        className="w-full border p-2 rounded"
                    />

                </div>


                {error && (

                    <p className="text-red-600">
                        {error}
                    </p>

                )}


                {message && (

                    <p className="text-green-600">
                        {message}
                    </p>

                )}


                <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                >

                    {loading
                        ? "Creating Account..."
                        : "Sign Up"}

                </button>

            </form>


            <p className="mt-4">

                Already have an account?{" "}

                <Link
                    href="/login"
                    className="underline"
                >
                    Login
                </Link>

            </p>

        </main>
    );
}
