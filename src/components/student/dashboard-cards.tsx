'use client';

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
  } from "@/components/ui/chart"
import { Progress } from "@/components/ui/progress";
import type { Student, Mark } from '@/lib/definitions';
import { User, BookOpen, Percent, MessageSquare } from "lucide-react";

export function PersonalInfoCard({ student }: { student: Student }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5 text-primary"/>
            Personal Information
        </CardTitle>
      </CardHeader>
      <CardContent className="text-sm space-y-2">
        <div className="flex justify-between">
            <span className="text-muted-foreground">Name</span>
            <span className="font-medium">{student.name}</span>
        </div>
        <div className="flex justify-between">
            <span className="text-muted-foreground">Class</span>
            <span className="font-medium">{student.class}</span>
        </div>
        <div className="flex justify-between">
            <span className="text-muted-foreground">Roll No.</span>
            <span className="font-medium">{student.rollNo}</span>
        </div>
      </CardContent>
    </Card>
  );
}

const chartConfig = {
    score: {
      label: "Score",
      color: "hsl(var(--primary))",
    },
}

export function MarksOverviewCard({ marks }: { marks: Mark[] }) {
    const averageScore = (marks.reduce((acc, mark) => acc + mark.score, 0) / marks.length).toFixed(1);

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-primary"/>
                    Marks Overview
                </CardTitle>
                <CardDescription>Your subject-wise scores and a visual summary.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6 sm:grid-cols-2">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Subject</TableHead>
                            <TableHead className="text-right">Score</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {marks.map((mark) => (
                            <TableRow key={mark.subject}>
                                <TableCell className="font-medium">{mark.subject}</TableCell>
                                <TableCell className="text-right">{mark.score}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                <div className="flex flex-col justify-between">
                    <ChartContainer config={chartConfig} className="h-[200px] w-full">
                      <BarChart accessibilityLayer data={marks}>
                        <CartesianGrid vertical={false} />
                        <XAxis
                          dataKey="subject"
                          tickLine={false}
                          tickMargin={10}
                          axisLine={false}
                          tickFormatter={(value) => value.slice(0, 3)}
                        />
                        <ChartTooltip
                          cursor={false}
                          content={<ChartTooltipContent indicator="dot" />}
                        />
                        <Bar dataKey="score" fill="var(--color-score)" radius={4} />
                      </BarChart>
                    </ChartContainer>
                    <div className="text-center text-sm font-medium">Average Score: {averageScore}</div>
                </div>
            </CardContent>
        </Card>
    );
}

export function AttendanceCard({ attendance }: { attendance: number }) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
              <Percent className="h-5 w-5 text-primary"/>
              Attendance
          </CardTitle>
          <CardDescription>Your attendance percentage for this term.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex items-center gap-4">
                <span className="text-4xl font-bold">{attendance}%</span>
                <Progress value={attendance} className="w-full" />
            </div>
        </CardContent>
      </Card>
    );
  }

export function RemarksCard({ remarks }: { remarks: string }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-primary"/>
                    Teacher's Remarks
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground italic">"{remarks}"</p>
            </CardContent>
        </Card>
    );
}
