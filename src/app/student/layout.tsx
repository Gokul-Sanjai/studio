'use client';

import React, { useEffect, useState } from 'react';
import { AppLayout, type NavItem } from "@/components/app-layout";
import { useFirestore, useUser } from '@/firebase';
import { doc, getDoc } from 'firebase/firestore';
import type { User } from "@/lib/definitions";
import { Skeleton } from '@/components/ui/skeleton';
import { useRouter, useSearchParams } from 'next/navigation';

const navItems: NavItem[] = [
  { href: "/student/dashboard", label: "Dashboard", icon: "LayoutDashboard" },
];

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user: authUser, isUserLoading } = useUser();
  const [user, setUser] = useState<User | null>(null);
  const firestore = useFirestore();
  const router = useRouter();
  const searchParams = useSearchParams();
  const studentId = searchParams.get('studentId');


  useEffect(() => {
    if (isUserLoading) return;
    if (!authUser) {
      router.push('/login/student');
      return;
    }
    
    // Ensure the studentId from the URL matches the logged-in user's ID
    if (authUser.uid !== studentId) {
        // Handle mismatch, e.g., redirect to their own dashboard or show an error
        router.push(`/student/dashboard?studentId=${authUser.uid}`);
        return;
    }

    const fetchUserData = async () => {
      const userDocRef = doc(firestore, "users", authUser.uid);
      const userDocSnap = await getDoc(userDocRef);
      if (userDocSnap.exists()) {
        const userData = userDocSnap.data() as Omit<User, 'userId'>;
        setUser({ ...userData, userId: authUser.uid });
      } else {
        router.push('/login/student');
      }
    };

    fetchUserData();
  }, [authUser, isUserLoading, firestore, router, studentId]);

  if (isUserLoading || !user) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Skeleton className="w-64 h-8" />
      </div>
    );
  }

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
