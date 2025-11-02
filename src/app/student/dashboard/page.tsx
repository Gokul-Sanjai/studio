import { DUMMY_LOGGED_IN_STUDENT, DUMMY_LOGGED_IN_STUDENT_USER } from "@/lib/data";
import { PersonalInfoCard, MarksOverviewCard, AttendanceCard, RemarksCard } from "@/components/student/dashboard-cards";

export default function StudentDashboard() {
  const student = DUMMY_LOGGED_IN_STUDENT;
  const user = DUMMY_LOGGED_IN_STUDENT_USER;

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
