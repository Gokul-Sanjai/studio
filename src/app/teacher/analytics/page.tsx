import { PerformanceCharts } from "@/components/teacher/performance-charts";
import { DUMMY_STUDENTS } from "@/lib/data";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
       <div>
        <h1 className="text-2xl font-bold font-headline">Performance Analytics</h1>
        <p className="text-muted-foreground">
          Visual summaries of student performance across classes.
        </p>
      </div>
      <PerformanceCharts students={DUMMY_STUDENTS} />
    </div>
  );
}
