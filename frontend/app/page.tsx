import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { DashboardMain } from "@/components/dashboard/dashboard-main";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        <DashboardSidebar />
        <DashboardMain />
      </div>
    </div>
  );
}
