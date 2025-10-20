import { Header } from "@/components/layout/header";
import { VitalsChart } from "@/components/health-tracker/vitals-chart";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function HealthTrackerPage() {
  return (
    <div className="flex h-full flex-col">
      <Header title="Health Tracker" />
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-3">
            <VitalsChart />
          </div>

          <Card className="md:col-span-3">
            <CardHeader>
              <CardTitle>Log New Entry</CardTitle>
              <CardDescription>Manually add your latest health data.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
                <div className="space-y-2">
                  <Label htmlFor="heart-rate">Heart Rate (bpm)</Label>
                  <Input id="heart-rate" type="number" placeholder="e.g., 72" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bp-systolic">Systolic (mmHg)</Label>
                  <Input id="bp-systolic" type="number" placeholder="e.g., 120" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bp-diastolic">Diastolic (mmHg)</Label>
                  <Input id="bp-diastolic" type="number" placeholder="e.g., 80" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sleep">Sleep (hours)</Label>
                  <Input id="sleep" type="number" placeholder="e.g., 7.5" />
                </div>
                <div className="sm:col-span-2 md:col-span-4">
                    <Button className="w-full sm:w-auto">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Save Entry
                    </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
