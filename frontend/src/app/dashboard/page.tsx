import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const Page = async () => {
    const cookieStore = await cookies();
    const token = cookieStore.get('token');

    if (!token) {
        redirect('/sign-in');
    }

    return (
        <h1>Hello</h1>
    );
};

export default Page;