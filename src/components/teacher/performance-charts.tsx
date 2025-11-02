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
  const classData = React.useMemo(() => {
    const dataByClass: { [key: string]: { totalScore: number; count: number, totalAttendance: number } } = {}

    students.forEach(student => {
      if (!dataByClass[student.class]) {
        dataByClass[student.class] = { totalScore: 0, count: 0, totalAttendance: 0 }
      }
      const avgScore = student.marks.reduce((acc, mark) => acc + mark.score, 0) / student.marks.length
      dataByClass[student.class].totalScore += avgScore
      dataByClass[student.class].totalAttendance += student.attendance
      dataByClass[student.class].count += 1
    })

    return Object.entries(dataByClass).map(([className, data]) => ({
      class: `Class ${className}`,
      averageScore: parseFloat((data.totalScore / data.count).toFixed(2)),
      averageAttendance: parseFloat((data.totalAttendance / data.count).toFixed(2)),
    }))
  }, [students])

  const chartConfig = {
    averageScore: {
      label: "Avg. Score",
      color: "hsl(var(--primary))",
    },
    averageAttendance: {
      label: "Avg. Attendance",
      color: "hsl(var(--accent))",
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Average Score by Class</CardTitle>
          <CardDescription>
            A comparison of the average academic scores for each class.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig}>
            <BarChart
              accessibilityLayer
              data={classData}
              margin={{ top: 20, right: 20, bottom: 5, left: 0 }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="class"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
              />
              <YAxis domain={[0, 100]} />
              <Tooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Bar dataKey="averageScore" fill="var(--color-averageScore)" radius={8} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Average Attendance by Class</CardTitle>
          <CardDescription>
            A comparison of the average attendance percentage for each class.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig}>
            <BarChart
              accessibilityLayer
              data={classData}
              margin={{ top: 20, right: 20, bottom: 5, left: 0 }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="class"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
              />
              <YAxis domain={[0, 100]} unit="%" />
              <Tooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Bar dataKey="averageAttendance" fill="var(--color-averageAttendance)" radius={8} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}
