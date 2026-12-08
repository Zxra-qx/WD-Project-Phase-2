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
