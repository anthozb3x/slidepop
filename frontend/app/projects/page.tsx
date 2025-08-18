import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { ProjectsList } from "@/components/projects/projects-list";

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        <DashboardSidebar />
        <div className="flex-1">
          <ProjectsList />
        </div>
      </div>
    </div>
  );
}
