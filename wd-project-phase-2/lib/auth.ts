import { createClient } from "./supabase/client";

export async function getCurrentUser() {
    const supabase = createClient();

    const {
        data: { user },
        error,
    } = await supabase.auth.getUser();

    if (error) {
        return null;
    }

    return user;
}


export async function getCurrentUserRole() {
    const supabase = createClient();

    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        return null;
    }

    const { data, error } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

    if (error) {
        console.error(error);
        return null;
    }

    return data.role;
}


export async function currentUserIsAdmin() {
    const role =
        await getCurrentUserRole();

    return role === "admin";
}
