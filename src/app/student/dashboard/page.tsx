'use client';

import { PersonalInfoCard, MarksOverviewCard, AttendanceCard, RemarksCard } from "@/components/student/dashboard-cards";
import { useSearchParams } from "next/navigation";
import { notFound } from "next/navigation";
import { useDoc, useFirestore, useUser, WithId } from "@/firebase";
import { doc } from "firebase/firestore";
import type { Student } from "@/lib/definitions";
import { Skeleton } from "@/components/ui/skeleton";
import { useMemoFirebase } from "@/firebase/provider";

export default function StudentDashboard() {
  const searchParams = useSearchParams();
  const studentId = searchParams.get('studentId');
  const firestore = useFirestore();
  const { user: authUser } = useUser();

  const studentDocRef = useMemoFirebase(() => {
    if (!studentId) return null;
    return doc(firestore, 'students', studentId);
  }, [firestore, studentId]);

  const { data: student, isLoading } = useDoc<Student>(studentDocRef);

  if (isLoading) {
    return (
        <div className="space-y-6">
            <Skeleton className="h-8 w-1/3" />
            <Skeleton className="h-4 w-1/2" />
            <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-6">
                    <Skeleton className="h-96 rounded-lg" />
                </div>
                <div className="lg:col-span-1 space-y-6">
                    <Skeleton className="h-40 rounded-lg" />
                    <Skeleton className="h-40 rounded-lg" />
                </div>
            </div>
            <Skeleton className="h-40 rounded-lg" />
        </div>
    );
  }

  if (!student) {
    // This could happen if the studentId is invalid or the user doesn't have permission
    if (!isLoading) {
        return notFound();
    }
    return null; // Or a more specific "not found" component
  }

  return (
    <div className="space-y-6">
       <div>
        <h1 className="text-2xl font-bold font-headline">Welcome, {student.name.split(' ')[0]}!</h1>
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
