'use client';

import { notFound, useParams } from "next/navigation";
import { StudentDetailsClient } from "@/components/teacher/student-details-client";
import { useDoc, useFirestore, WithId } from "@/firebase";
import { doc } from "firebase/firestore";
import type { Student } from "@/lib/definitions";
import { Skeleton } from "@/components/ui/skeleton";
import { useMemoFirebase } from "@/firebase/provider";

export default function StudentDetailsPage() {
  const params = useParams();
  const firestore = useFirestore();
  const studentId = params.studentId as string;

  const studentDocRef = useMemoFirebase(() => {
    if (!studentId) return null;
    return doc(firestore, 'students', studentId);
  }, [firestore, studentId]);

  const { data: student, isLoading } = useDoc<Student>(studentDocRef);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-1/2" />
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
    return notFound();
  }

  return <StudentDetailsClient student={student} />;
}
