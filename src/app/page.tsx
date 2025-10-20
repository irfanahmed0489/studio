import { Header } from "@/components/layout/header";
import { WelcomeBanner } from "@/components/dashboard/welcome-banner";
import { HealthOverview } from "@/components/dashboard/health-overview";
import { MedicineChecklist } from "@/components/dashboard/medicine-checklist";
import { QuickActions } from "@/components/dashboard/quick-actions";

export default function Home() {
  return (
    <div className="flex h-full flex-col">
      <Header title="Dashboard" />
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col gap-6">
          <WelcomeBanner />
          <div className="grid gap-6 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <HealthOverview />
            </div>
            <div className="lg:col-span-2">
              <QuickActions />
            </div>
          </div>
          <MedicineChecklist />
        </div>
      </main>
    </div>
  );
}
