import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { TemplatesGallery } from "@/components/templates/templates-gallery";

export default function TemplatesPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        <DashboardSidebar />
        <div className="flex-1">
          <TemplatesGallery />
        </div>
      </div>
    </div>
  );
}
