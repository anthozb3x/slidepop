import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { CarouselCreator } from "@/components/carousel/carousel-creator";

export default function CreateCarouselPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        <DashboardSidebar />
        <div className="flex-1">
          <CarouselCreator />
        </div>
      </div>
    </div>
  );
}
