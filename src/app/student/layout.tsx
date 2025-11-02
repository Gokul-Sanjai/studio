'use client';

import { AppLayout, type NavItem } from "@/components/app-layout";
import { DUMMY_STUDENTS, DUMMY_TEACHER } from "@/lib/data";
import { useSearchParams } from "next/navigation";
import { notFound } from "next/navigation";

const navItems: NavItem[] = [
  { href: "/student/dashboard", label: "Dashboard", icon: "LayoutDashboard" },
];

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const searchParams = useSearchParams();
  const studentId = searchParams.get('studentId');
  
  const student = DUMMY_STUDENTS.find(s => s.studentId === studentId);

  if (!student) {
    // In a real app, you'd have a proper auth check here
    // For now, we can show a generic error or redirect
    // notFound(); 
    // This would show a 404, which might not be ideal. 
    // Let's create a placeholder user or show a loading state.
    // Or, for dummy data, let's just use the first student as a fallback.
    const fallbackStudent = DUMMY_STUDENTS[0];
     const user = {
      userId: fallbackStudent.studentId,
      name: fallbackStudent.name,
      email: fallbackStudent.email,
      role: 'student' as const
    };
     const navItemsWithQuery = navItems.map(item => ({
      ...item,
      href: `${item.href}?studentId=${user.userId}`,
    }));
     return (
      <AppLayout user={user} navItems={navItemsWithQuery}>
        {children}
      </AppLayout>
    );
  }

  const user = {
    userId: student.studentId,
    name: student.name,
    email: student.email,
    role: 'student' as const
  };

  const navItemsWithQuery = navItems.map(item => ({
    ...item,
    href: `${item.href}?studentId=${user.userId}`,
  }));


  return (
    <AppLayout user={user} navItems={navItemsWithQuery}>
      {children}
    </AppLayout>
  );
}
