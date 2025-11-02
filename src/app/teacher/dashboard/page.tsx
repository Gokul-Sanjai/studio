'use client';

import StudentTable from "@/components/teacher/student-table";
import { useStudents } from "../layout";

export default function TeacherDashboard() {
  const { students, setStudents } = useStudents();

  const handleStudentUpdate = (updatedStudents: any[]) => {
    setStudents(updatedStudents);
  };

  return (
    <div className="space-y-6">
       <div>
        <h1 className="text-2xl font-bold font-headline">Student Overview</h1>
        <p className="text-muted-foreground">
          View, add, edit, and manage all student records.
        </p>
      </div>
      <StudentTable students={students} onStudentsChange={handleStudentUpdate} />
    </div>
  );
}
