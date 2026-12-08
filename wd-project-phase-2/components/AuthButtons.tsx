/*
 * Name: Roselle Blanco
 * Date: December 7, 2026
 * Description:
 * This component manages the authentication buttons displayed in the navigation bar.
 * It checks Supabase to determine whether a user is currently logged into the application.
 * Based on the authentication state, it displays either Login and Sign Up links or a Logout button.
 * It listens for authentication changes so the navigation updates when a user logs in or out.
 * The output is a responsive authentication section that reflects the user's current session.
 */
"use client";

import Link from "next/link";

import {
    useEffect,
    useState,
} from "react";

import { useRouter }
    from "next/navigation";

import type { User }
    from "@supabase/supabase-js";

import { createClient }
    from "../lib/supabase/client";


export default function AuthButtons() {

    const supabase =
        createClient();

    const router =
        useRouter();

    const [user, setUser] =
        useState<User | null>(null);


    useEffect(() => {

        async function loadUser() {

            const {
                data: { user },
            } =
                await supabase.auth
                    .getUser();

            setUser(user);
        }


        loadUser();


        const {
            data: {
                subscription,
            },
        } =
            supabase.auth
                .onAuthStateChange(
                    (_event, session) => {

                        setUser(
                            session?.user ??
                            null
                        );

                    }
                );


        return () => {

            subscription.unsubscribe();

        };

    }, [supabase.auth]);


    async function handleLogout() {

        await supabase.auth
            .signOut();

        router.push("/");

        router.refresh();
    }


    if (user) {

        return (

            <button
                type="button"
                onClick={handleLogout}
                className="font-semibold"
            >
                Logout
            </button>

        );

    }


    return (

        <div className="flex gap-4">

            <Link href="/login">
                Login
            </Link>

            <Link href="/signup">
                Sign Up
            </Link>

        </div>

    );
}
