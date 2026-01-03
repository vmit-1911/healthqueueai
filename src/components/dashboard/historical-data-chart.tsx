'use client';

import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import type { HistoricalData } from '@/lib/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Bone } from 'lucide-react';

const chartConfigWaitTimes = {
  OPD: { label: 'OPD', color: 'hsl(var(--chart-1))' },
  Diagnostics: { label: 'Diagnostics', color: 'hsl(var(--chart-2))' },
  Emergency: { label: 'Emergency', color: 'hsl(var(--destructive))' },
  Orthopedics: { label: 'Orthopedics', color: 'hsl(var(--chart-4))', icon: Bone },
};

const chartConfigPeakHours = {
    patients: { label: 'Patients', color: 'hsl(var(--chart-1))' },
};

export function HistoricalDataChart({
  initialData,
}: {
  initialData: HistoricalData;
}) {
  return (
    <Tabs defaultValue="wait-times" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="wait-times">Wait Time Trends</TabsTrigger>
        <TabsTrigger value="peak-hours">Peak Hours</TabsTrigger>
      </TabsList>
      <TabsContent value="wait-times">
        <ChartContainer config={chartConfigWaitTimes} className="h-[300px] w-full">
          <LineChart
            accessibilityLayer
            data={initialData.waitTimes}
            margin={{ top: 20, left: 12, right: 12, bottom: 5 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="name"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => `${value} min`}
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Line
              dataKey="OPD"
              type="monotone"
              stroke="var(--color-OPD)"
              strokeWidth={2}
              dot={false}
            />
            <Line
              dataKey="Diagnostics"
              type="monotone"
              stroke="var(--color-Diagnostics)"
              strokeWidth={2}
              dot={false}
            />
             <Line
              dataKey="Emergency"
              type="monotone"
              stroke="var(--color-Emergency)"
              strokeWidth={2}
              dot={false}
            />
            <Line
              dataKey="Orthopedics"
              type="monotone"
              stroke="var(--color-Orthopedics)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </TabsContent>
      <TabsContent value="peak-hours">
        <ChartContainer config={chartConfigPeakHours} className="h-[300px] w-full">
            <BarChart accessibilityLayer data={initialData.peakHours} margin={{ top: 20, left: 12, right: 12, bottom: 5 }}>
                <CartesianGrid vertical={false} />
                <XAxis
                dataKey="hour"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                />
                <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    />
                <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="line" />}
                />
                <Bar dataKey="patients" fill="var(--color-patients)" radius={4} />
            </BarChart>
        </ChartContainer>
      </TabsContent>
    </Tabs>
  );
}
