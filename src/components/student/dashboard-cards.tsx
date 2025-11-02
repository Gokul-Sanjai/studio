'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Legend } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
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
import { WithId } from "@/firebase";

export function PersonalInfoCard({ student }: { student: WithId<Student> | Student }) {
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
            <span className="text-muted-foreground">Roll No.</span>
            <span className="font-medium">{student.rollNo}</span>
        </div>
      </CardContent>
    </Card>
  );
}

const chartConfig = {
    iat1: {
      label: "IAT1",
      color: "hsl(var(--chart-1))",
    },
    iat2: {
      label: "IAT2",
      color: "hsl(var(--chart-2))",
    },
}

export function MarksOverviewCard({ marks }: { marks: Mark[] }) {
    const totalIAT1 = marks.reduce((acc, mark) => acc + (mark.iat1 || 0), 0);
    const totalIAT2 = marks.reduce((acc, mark) => acc + (mark.iat2 || 0), 0);
    const avgIAT1 = marks.length > 0 ? (totalIAT1 / marks.length).toFixed(1) : 0;
    const avgIAT2 = marks.length > 0 ? (totalIAT2 / marks.length).toFixed(1) : 0;

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-primary"/>
                    Marks Overview
                </CardTitle>
                <CardDescription>Your subject-wise scores for IAT1 and IAT2.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Subject</TableHead>
                            <TableHead className="text-right">IAT1</TableHead>
                            <TableHead className="text-right">IAT2</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {marks.map((mark) => (
                            <TableRow key={mark.subject}>
                                <TableCell className="font-medium">{mark.subject}</TableCell>
                                <TableCell className="text-right">{mark.iat1 || 'N/A'}</TableCell>
                                <TableCell className="text-right">{mark.iat2 || 'N/A'}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                <div className="flex flex-col gap-4">
                    <ChartContainer config={chartConfig} className="h-[250px] w-full">
                      <BarChart accessibilityLayer data={marks}>
                        <CartesianGrid vertical={false} />
                        <XAxis
                          dataKey="subject"
                          tickLine={false}
                          tickMargin={10}
                          axisLine={false}
                          tickFormatter={(value) => value.slice(0, 3)}
                        />
                        <YAxis />
                        <ChartTooltip
                          cursor={false}
                          content={<ChartTooltipContent indicator="dot" />}
                        />
                        <Legend />
                        <Bar dataKey="iat1" fill="var(--color-iat1)" radius={4} />
                        <Bar dataKey="iat2" fill="var(--color-iat2)" radius={4} />
                      </BarChart>
                    </ChartContainer>
                    <div className="text-center text-sm font-medium">
                        Average IAT1: {avgIAT1} | Average IAT2: {avgIAT2}
                    </div>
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
