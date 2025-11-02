"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts"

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

type PerformanceChartsProps = {
    students: Student[];
}

export function PerformanceCharts({ students }: PerformanceChartsProps) {
  const chartData = React.useMemo(() => {
    const totalScore = students.reduce((acc, student) => {
        const avgScore = student.marks.reduce((markAcc, mark) => markAcc + mark.score, 0) / student.marks.length;
        return acc + avgScore;
    }, 0);
    const totalAttendance = students.reduce((acc, student) => acc + student.attendance, 0);

    const averageScore = students.length > 0 ? (totalScore / students.length) : 0;
    const averageAttendance = students.length > 0 ? (totalAttendance / students.length) : 0;

    return [
        {
            name: "Overall",
            averageScore: parseFloat(averageScore.toFixed(2)),
            averageAttendance: parseFloat(averageAttendance.toFixed(2)),
        }
    ]

  }, [students]);

  const scoreDistribution = React.useMemo(() => {
    const distribution = [
        { range: "0-40", count: 0 },
        { range: "41-60", count: 0 },
        { range: "61-80", count: 0 },
        { range: "81-100", count: 0 },
    ];
    students.forEach(student => {
        const avgScore = student.marks.reduce((acc, mark) => acc + mark.score, 0) / student.marks.length;
        if(avgScore <= 40) distribution[0].count++;
        else if(avgScore <= 60) distribution[1].count++;
        else if(avgScore <= 80) distribution[2].count++;
        else distribution[3].count++;
    });
    return distribution;
  }, [students]);

  const chartConfig = {
    averageScore: {
      label: "Avg. Score",
      color: "hsl(var(--primary))",
    },
    count: {
        label: "Students",
        color: "hsl(var(--accent))",
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Overall Average Score</CardTitle>
          <CardDescription>
            The average score of all students.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="text-4xl font-bold text-center p-8">
                {chartData[0].averageScore}%
            </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Score Distribution</CardTitle>
          <CardDescription>
            Number of students in different score ranges.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig}>
            <BarChart
              accessibilityLayer
              data={scoreDistribution}
              margin={{ top: 20, right: 20, bottom: 5, left: 0 }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="range"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
              />
              <YAxis allowDecimals={false} />
              <Tooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Bar dataKey="count" fill="var(--color-count)" radius={8} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}
