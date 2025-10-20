import { Header } from "@/components/layout/header";
import { AnalyzerForm } from "@/components/symptom-analyzer/analyzer-form";

export default function SymptomAnalyzerPage() {
  return (
    <div className="flex h-full flex-col">
      <Header title="Symptom Analyzer" />
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
        <AnalyzerForm />
      </main>
    </div>
  );
}
