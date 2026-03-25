import { DashboardView } from "@/modules/dashboard/ui/views/dashboard-view";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const Page = async () => {
    const cookieStore = await cookies();
    const token = cookieStore.get('token');

    if (!token) {
        redirect('/sign-in');
    }

    return (
        <DashboardView />
    );
};

export default Page;