import { DUMMY_STUDENTS } from "@/lib/data";
import { notFound } from "next/navigation";
import { StudentDetailsClient } from "@/components/teacher/student-details-client";

export default function StudentDetailsPage({ params }: { params: { studentId: string } }) {
  const student = DUMMY_STUDENTS.find(s => s.studentId === params.studentId);

  if (!student) {
    notFound();
  }

  return <StudentDetailsClient student={student} />;
}
