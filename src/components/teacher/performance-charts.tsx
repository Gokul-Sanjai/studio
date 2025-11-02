"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart"
import type { Student } from "@/lib/definitions"
import { ArrowDown, ArrowUp } from "lucide-react"

type PerformanceChartsProps = {
    students: Student[];
}

export function PerformanceCharts({ students }: PerformanceChartsProps) {
  const chartData = React.useMemo(() => {
    let totalIAT1 = 0;
    let totalIAT2 = 0;
    let studentCountWithMarks = 0;

    students.forEach(student => {
        if (student.marks && student.marks.length > 0) {
            studentCountWithMarks++;
            totalIAT1 += student.marks.reduce((acc, m) => acc + (m.iat1 || 0), 0) / student.marks.length;
            totalIAT2 += student.marks.reduce((acc, m) => acc + (m.iat2 || 0), 0) / student.marks.length;
        }
    });

    const averageIAT1 = studentCountWithMarks > 0 ? (totalIAT1 / studentCountWithMarks) : 0;
    const averageIAT2 = studentCountWithMarks > 0 ? (totalIAT2 / studentCountWithMarks) : 0;

    return [
        { name: "IAT1", averageScore: parseFloat(averageIAT1.toFixed(2)) },
        { name: "IAT2", averageScore: parseFloat(averageIAT2.toFixed(2)) },
    ]

  }, [students]);

  const progressDistribution = React.useMemo(() => {
    const distribution = { inclined: 0, declined: 0, steady: 0 };
    students.forEach(student => {
        if (!student.marks || student.marks.length === 0) return;
        const totalIAT1 = student.marks.reduce((acc, m) => acc + (m.iat1 || 0), 0);
        const totalIAT2 = student.marks.reduce((acc, m) => acc + (m.iat2 || 0), 0);
        const avgIAT1 = totalIAT1 / student.marks.length;
        const avgIAT2 = totalIAT2 / student.marks.length;

        if(avgIAT2 > avgIAT1) distribution.inclined++;
        else if(avgIAT2 < avgIAT1) distribution.declined++;
        else distribution.steady++;
    });
    return [
        { name: 'Inclined', students: distribution.inclined, fill: 'hsl(var(--chart-2))' },
        { name: 'Declined', students: distribution.declined, fill: 'hsl(var(--destructive))' },
        { name: 'Steady', students: distribution.steady, fill: 'hsl(var(--chart-5))' },
    ];
  }, [students]);

  const chartConfig = {
    averageScore: {
      label: "Avg. Score",
      color: "hsl(var(--primary))",
    },
    students: {
        label: "Students",
        color: "hsl(var(--accent))",
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>IAT Performance Comparison</CardTitle>
          <CardDescription>
            Average student scores in IAT1 vs IAT2.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig}>
            <BarChart accessibilityLayer data={chartData}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="name" tickLine={false} tickMargin={10} axisLine={false} />
                <YAxis />
                <Tooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                <Bar dataKey="averageScore" fill="var(--color-averageScore)" radius={8} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Student Progress Distribution</CardTitle>
          <CardDescription>
            How many students have inclined, declined, or stayed steady.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig}>
            <BarChart
              accessibilityLayer
              data={progressDistribution}
              layout="vertical"
              margin={{ top: 0, right: 20, bottom: 0, left: 0 }}
            >
              <CartesianGrid horizontal={false} />
              <YAxis
                dataKey="name"
                type="category"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
              />
              <XAxis type="number" hide />
              <Tooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Bar dataKey="students" layout="vertical" radius={8}>
                {progressDistribution.map((entry, index) => (
                    <Bar key={`cell-${index}`} dataKey="students" fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}
