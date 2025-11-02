'use client';

import StudentTable from "@/components/teacher/student-table";
import { useCollection, useFirestore, WithId } from "@/firebase";
import { Student } from "@/lib/definitions";
import { collection } from "firebase/firestore";
import { useMemoFirebase } from "@/firebase/provider";
import { Skeleton } from "@/components/ui/skeleton";

export default function TeacherDashboard() {
  const firestore = useFirestore();
  
  const studentsCollection = useMemoFirebase(() => {
    return collection(firestore, 'students');
  }, [firestore]);

  const { data: students, isLoading } = useCollection<Student>(studentsCollection);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-1/4" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
       <div>
        <h1 className="text-2xl font-bold font-headline">Student Overview</h1>
        <p className="text-muted-foreground">
          View, add, edit, and manage all student records.
        </p>
      </div>
      <StudentTable students={students || []} />
    </div>
  );
}
