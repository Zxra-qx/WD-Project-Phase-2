/*
 * Name: Roselle Blanco
 * Date: December 7, 2026
 * Description:
 * This page allows registered users to log into the electronics store.
 * It accepts an email address and password through the login form.
 * Supabase Authentication processes the credentials and verifies whether they are valid.
 * Successful users are authenticated and redirected back to the main application.
 * The output is either an authenticated session or an error message for invalid credentials.
 */
"use client";

import {
    FormEvent,
    useState,
} from "react";

import Link from "next/link";

import { useRouter }
    from "next/navigation";

import { createClient }
    from "../../lib/supabase/client";


export default function LoginPage() {

    const router =
        useRouter();

    const supabase =
        createClient();


    const [email, setEmail] =
        useState("");

    const [password, setPassword] =
        useState("");

    const [error, setError] =
        useState("");

    const [loading, setLoading] =
        useState(false);


    async function handleLogin(
        event: FormEvent<HTMLFormElement>
    ) {

        event.preventDefault();

        setError("");
        setLoading(true);


        const { error } =
            await supabase.auth
                .signInWithPassword({

                    email,
                    password,

                });


        if (error) {

            setError(
                "Invalid email or password."
            );

            setLoading(false);

            return;

        }


        setLoading(false);

        router.push("/");

        router.refresh();
    }


    return (

        <main className="max-w-md mx-auto p-8">

            <h1 className="text-3xl font-bold mb-6">
                Login
            </h1>


            <form
                onSubmit={handleLogin}
                className="space-y-4"
            >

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
                        required
                        className="w-full border p-2 rounded"
                    />

                </div>


                {error && (

                    <p className="text-red-600">
                        {error}
                    </p>

                )}


                <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                >

                    {loading
                        ? "Logging in..."
                        : "Login"}

                </button>

            </form>


            <p className="mt-4">

                Don't have an account?{" "}

                <Link
                    href="/signup"
                    className="underline"
                >
                    Sign Up
                </Link>

            </p>

        </main>
    );
}
