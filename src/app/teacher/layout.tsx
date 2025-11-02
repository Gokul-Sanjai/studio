'use client';

import { AppLayout, type NavItem } from "@/components/app-layout";
import { DUMMY_TEACHER, DUMMY_STUDENTS } from "@/lib/data";
import { Student } from "@/lib/definitions";
import React, { useState, createContext, useContext } from 'react';

const navItems: NavItem[] = [
  { href: "/teacher/dashboard", label: "Dashboard", icon: "LayoutDashboard" },
  { href: "/teacher/profile", label: "Profile", icon: "User" },
];

// 1. Create a Context to hold student data and updater function
interface StudentsContextType {
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
}

export const StudentsContext = createContext<StudentsContextType | undefined>(undefined);

export const useStudents = () => {
  const context = useContext(StudentsContext);
  if (!context) {
    throw new Error('useStudents must be used within a StudentsProvider');
  }
  return context;
};


export default function TeacherLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // 2. Manage the student state here in the layout
  const [students, setStudents] = useState<Student[]>(DUMMY_STUDENTS);

  return (
    // 3. Provide the state and setter to all children
    <StudentsContext.Provider value={{ students, setStudents }}>
      <AppLayout user={DUMMY_TEACHER} navItems={navItems}>
        {children}
      </AppLayout>
    </StudentsContext.Provider>
  );
}
