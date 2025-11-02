import StudentTable from "@/components/teacher/student-table";
import { DUMMY_STUDENTS } from "@/lib/data";

export default function TeacherDashboard() {
  return (
    <div className="space-y-6">
       <div>
        <h1 className="text-2xl font-bold font-headline">Student Overview</h1>
        <p className="text-muted-foreground">
          View, add, edit, and manage all student records.
        </p>
      </div>
      <StudentTable students={DUMMY_STUDENTS} />
    </div>
  );
}
