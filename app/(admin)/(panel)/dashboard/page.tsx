import { DashboardOverview } from "@/app/components/admin/dashboard/DashboardOverview";
import { getDashboardData } from "@/app/lib/repositories/dashboard.repository";
import { requireAdmin } from "@/app/lib/auth/requireAdmin";

export default async function DashboardPage() {
    await requireAdmin();

    const data = await getDashboardData();

    return <DashboardOverview data={data} />;
}