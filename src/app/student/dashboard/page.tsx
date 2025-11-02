'use client';

import { DUMMY_STUDENTS } from "@/lib/data";
import { PersonalInfoCard, MarksOverviewCard, AttendanceCard, RemarksCard } from "@/components/student/dashboard-cards";
import { useSearchParams } from "next/navigation";
import { notFound } from "next/navigation";

export default function StudentDashboard() {
  const searchParams = useSearchParams();
  const studentId = searchParams.get('studentId');
  const student = DUMMY_STUDENTS.find(s => s.studentId === studentId);

  if (!student) {
    // You can render a "not found" state or redirect
    return notFound();
  }

  const user = {
    name: student.name,
    email: student.email,
    role: 'student',
    userId: student.studentId
  };

  return (
    <div className="space-y-6">
       <div>
        <h1 className="text-2xl font-bold font-headline">Welcome, {user.name.split(' ')[0]}!</h1>
        <p className="text-muted-foreground">
          Here is a summary of your academic performance.
        </p>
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
