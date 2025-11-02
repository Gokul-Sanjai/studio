'use client';

import { useState } from 'react';
import StudentTable from "@/components/teacher/student-table";
import { DUMMY_STUDENTS } from "@/lib/data";
import { Student } from '@/lib/definitions';

export default function TeacherDashboard() {
  const [students, setStudents] = useState<Student[]>(DUMMY_STUDENTS);

  const handleStudentUpdate = (updatedStudents: Student[]) => {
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
