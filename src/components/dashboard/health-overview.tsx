'use client';

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { healthMetrics } from '@/lib/data';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

export function HealthOverview() {
  const chartConfig = {
    heartRate: {
      label: 'Heart Rate',
      color: 'hsl(var(--chart-1))',
    },
    sleep: {
      label: 'Sleep',
      color: 'hsl(var(--chart-2))',
    },
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Health Overview</CardTitle>
        <CardDescription>A summary of your key metrics this week.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ChartContainer config={chartConfig} className="h-full w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={healthMetrics} accessibilityLayer>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="date"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  yAxisId="left"
                  orientation="left"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value} bpm`}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value}h`}
                />
                <Tooltip content={<ChartTooltipContent />} />
                <Bar dataKey="heartRate" yAxisId="left" fill="hsl(var(--chart-1))" name="Heart Rate" radius={[4, 4, 0, 0]} />
                <Bar dataKey="sleep" yAxisId="right" fill="hsl(var(--chart-2))" name="Sleep" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}
