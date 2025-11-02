'use client';

import React, { useEffect, useState } from 'react';
import { AppLayout, type NavItem } from "@/components/app-layout";
import { useAuth, useCollection, useFirestore, useUser, WithId } from '@/firebase';
import { collection, doc, getDoc } from 'firebase/firestore';
import type { Student, User } from "@/lib/definitions";
import { Skeleton } from '@/components/ui/skeleton';
import { useRouter } from 'next/navigation';


const navItems: NavItem[] = [
  { href: "/teacher/dashboard", label: "Dashboard", icon: "LayoutDashboard" },
  { href: "/teacher/profile", label: "Profile", icon: "User" },
];

export default function TeacherLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user: authUser, isUserLoading } = useUser();
  const [user, setUser] = useState<User | null>(null);
  const firestore = useFirestore();
  const router = useRouter();

  useEffect(() => {
    if (isUserLoading) return;
    if (!authUser) {
      router.push('/login/teacher');
      return;
    }

    const fetchUserData = async () => {
      const userDocRef = doc(firestore, "users", authUser.uid);
      const userDocSnap = await getDoc(userDocRef);
      if (userDocSnap.exists()) {
        const userData = userDocSnap.data() as Omit<User, 'userId'>;
        if (userData.role === 'teacher') {
          setUser({ ...userData, userId: authUser.uid });
        } else {
          // Log out or redirect if the user is not a teacher
          router.push('/login/teacher');
        }
      } else {
        // Handle case where user doc doesn't exist
        router.push('/login/teacher');
      }
    };

    fetchUserData();
  }, [authUser, isUserLoading, firestore, router]);


  if (isUserLoading || !user) {
    return (
      <div className="flex items-center justify-center h-screen">
          <Skeleton className="w-64 h-8" />
      </div>
    );
  }

  return (
    <AppLayout user={user} navItems={navItems}>
      {children}
    </AppLayout>
  );
}
