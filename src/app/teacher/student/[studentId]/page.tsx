'use client';

import { DUMMY_STUDENTS } from "@/lib/data";
import { PersonalInfoCard, MarksOverviewCard, AttendanceCard, RemarksCard } from "@/components/student/dashboard-cards";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function StudentDetailsPage({ params }: { params: { studentId: string } }) {
  const student = DUMMY_STUDENTS.find(s => s.studentId === params.studentId);

  if (!student) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button asChild variant="outline" size="icon">
            <Link href="/teacher/dashboard">
                <ArrowLeft />
                <span className="sr-only">Back to Dashboard</span>
            </Link>
        </Button>
        <div>
            <h1 className="text-2xl font-bold font-headline">Student Details</h1>
            <p className="text-muted-foreground">
            Academic performance summary for {student.name}.
            </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <MarksOverviewCard marks={student.marks} />
        </div>
        <div className="lg:col-span-1 space-y-6">
          <PersonalInfoCard student={student} />
          <AttendanceCard attendance={student.attendance} />
        </div>
      </div>
      <div>
        <RemarksCard remarks={student.remarks} />
      </div>

    </div>
  );
}
