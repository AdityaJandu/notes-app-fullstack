import { SignInView } from "@/modules/auth/ui/views/sign-in-view";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";


const Page = async () => {
    const cookieStore = await cookies();
    const token = cookieStore.get('token');

    if (token) {
        // If token exists, redirect to dashboard:
        redirect("/dashboard");

    }


    return (
        <SignInView />
    );
};

export default Page;