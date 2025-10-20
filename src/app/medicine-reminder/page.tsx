import { Header } from "@/components/layout/header";
import { ReminderList } from "@/components/medicine-reminder/reminder-list";

export default function MedicineReminderPage() {
  return (
    <div className="flex h-full flex-col">
      <Header title="Medicine Reminders" />
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
        <ReminderList />
      </main>
    </div>
  );
}
