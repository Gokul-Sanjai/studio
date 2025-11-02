import { AppLayout, type NavItem } from "@/components/app-layout";
import { DUMMY_TEACHER } from "@/lib/data";
import { LayoutDashboard, Users, BarChart2 } from "lucide-react";

const navItems: NavItem[] = [
  { href: "/teacher/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/teacher/analytics", label: "Analytics", icon: BarChart2 },
];

export default function TeacherLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppLayout user={DUMMY_TEACHER} navItems={navItems}>
      {children}
    </AppLayout>
  );
}
