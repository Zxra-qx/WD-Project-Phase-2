/*
 * Name: Roselle Blanco
 * Date: December 7, 2026
 * Description:
 * This page provides a protected area intended only for administrator accounts.
 * It checks the currently authenticated Supabase user and retrieves their role from the profiles table.
 * Users who are not logged in are redirected to the login page before accessing administrator content.
 * Authenticated users without the administrator role are redirected back to the home page.
 * The output is an administrator page that is displayed only when the account has the correct access level.
 */
"use client";

import {
    useEffect,
    useState,
} from "react";

import { useRouter }
    from "next/navigation";

import { createClient }
    from "../../lib/supabase/client";


export default function AdminPage() {

    const router =
        useRouter();

    const supabase =
        createClient();


    const [loading, setLoading] =
        useState(true);


    useEffect(() => {

        async function checkAdmin() {

            const {
                data: { user },
            } =
                await supabase.auth
                    .getUser();


            if (!user) {

                router.replace(
                    "/login"
                );

                return;

            }


            const {
                data,
                error,
            } =
                await supabase
                    .from("profiles")
                    .select("role")
                    .eq("id", user.id)
                    .single();


            if (
                error ||
                data?.role !== "admin"
            ) {

                router.replace("/");

                return;

            }


            setLoading(false);

        }


        checkAdmin();

    }, [router, supabase]);


    if (loading) {

        return (

            <p className="p-8">
                Checking permissions...
            </p>

        );

    }


    return (

        <main className="p-8">

            <h1 className="text-3xl font-bold">
                Administrator Area
            </h1>

            <p className="mt-4">
                Only administrators can
                access this page.
            </p>

        </main>

    );
}
