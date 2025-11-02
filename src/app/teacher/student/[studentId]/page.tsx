'use client';

import { notFound, useParams } from "next/navigation";
import { StudentDetailsClient } from "@/components/teacher/student-details-client";
import { useStudents } from "../../layout";

export default function StudentDetailsPage() {
  const params = useParams();
  const { students } = useStudents();
  const studentId = params.studentId as string;

  const student = students.find(s => s.studentId === studentId);

  if (!student) {
    // We call notFound() which is a Next.js function to render a 404 page.
    notFound();
  }

  // We pass the found student to the client component that will render the UI.
  return <StudentDetailsClient student={student} />;
}
