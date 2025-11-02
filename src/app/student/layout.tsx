import { AppLayout, type NavItem } from "@/components/app-layout";
import { DUMMY_LOGGED_IN_STUDENT_USER } from "@/lib/data";
import { LayoutDashboard } from "lucide-react";

const navItems: NavItem[] = [
  { href: "/student/dashboard", label: "Dashboard", icon: LayoutDashboard },
];

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppLayout user={DUMMY_LOGGED_IN_STUDENT_USER} navItems={navItems}>
      {children}
    </AppLayout>
  );
}
