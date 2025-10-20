"use client";

import {
  Line,
  LineChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { format } from 'date-fns';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";
import { vitalsHistory } from "@/lib/data";

export function VitalsChart() {
  const chartData = vitalsHistory.map(item => ({
    ...item,
    date: format(new Date(item.date), 'MMM d'),
    bloodPressureSystolic: item.bloodPressure?.systolic,
    bloodPressureDiastolic: item.bloodPressure?.diastolic,
  }));

  const chartConfig = {
    heartRate: {
      label: "Heart Rate",
      color: "hsl(var(--chart-1))",
    },
    bloodPressureSystolic: {
      label: "Systolic",
      color: "hsl(var(--chart-2))",
    },
    bloodPressureDiastolic: {
      label: "Diastolic",
      color: "hsl(var(--chart-3))",
    },
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Health Vitals History</CardTitle>
        <CardDescription>Tracking your heart rate and blood pressure over time.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[350px] w-full">
          <ChartContainer config={chartConfig} className="h-full w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={chartData}
                margin={{
                  top: 5,
                  right: 10,
                  left: -10,
                  bottom: 0,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="date"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  domain={['dataMin - 10', 'dataMax + 10']}
                />
                <Tooltip content={<ChartTooltipContent indicator="dot" />} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="heartRate"
                  stroke="hsl(var(--chart-1))"
                  strokeWidth={2}
                  name="Heart Rate (bpm)"
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="bloodPressureSystolic"
                  stroke="hsl(var(--chart-2))"
                  strokeWidth={2}
                  name="Systolic (mmHg)"
                  dot={false}
                />
                 <Line
                  type="monotone"
                  dataKey="bloodPressureDiastolic"
                  stroke="hsl(var(--chart-3))"
                  strokeWidth={2}
                  name="Diastolic (mmHg)"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}
