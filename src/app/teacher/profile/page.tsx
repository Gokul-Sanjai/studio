'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import type { User } from '@/lib/definitions';
import { Edit, Save, X } from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { useFirestore, useUser, updateDocumentNonBlocking } from '@/firebase';
import { Skeleton } from '@/components/ui/skeleton';

export default function ProfilePage() {
  const { user: authUser, isUserLoading } = useUser();
  const firestore = useFirestore();
  const [user, setUser] = useState<User | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState<User | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (authUser) {
      const userDocRef = doc(firestore, "users", authUser.uid);
      getDoc(userDocRef).then(docSnap => {
        if (docSnap.exists()) {
          const userData = { userId: docSnap.id, ...docSnap.data() } as User;
          setUser(userData);
          setEditedUser(userData);
        }
      });
    }
  }, [authUser, firestore]);

  const handleEditToggle = () => {
    if (isEditing && user) {
      setEditedUser(user);
    }
    setIsEditing(!isEditing);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (editedUser) {
      const { name, value } = e.target;
      setEditedUser({ ...editedUser, [name]: value });
    }
  };

  const handleSave = () => {
    if (editedUser && authUser) {
      const userDocRef = doc(firestore, 'users', authUser.uid);
      const { userId, ...dataToSave } = editedUser;
      updateDocumentNonBlocking(userDocRef, dataToSave);
      setUser(editedUser);
      setIsEditing(false);
      toast({
        title: "Profile Updated",
        description: "Your profile information has been saved successfully.",
        className: "bg-accent text-accent-foreground"
      });
    }
  };

  if (isUserLoading || !user) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-1/4" />
        <Skeleton className="h-4 w-1/2" />
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-1/3" />
            <Skeleton className="h-4 w-1/4" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-headline">My Profile</h1>
        <p className="text-muted-foreground">
          View and manage your profile information.
        </p>
      </div>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Profile Details</CardTitle>
            <CardDescription>Your personal information.</CardDescription>
          </div>
          {!isEditing && (
            <Button variant="outline" size="icon" onClick={handleEditToggle}>
              <Edit className="h-4 w-4" />
              <span className="sr-only">Edit Profile</span>
            </Button>
          )}
        </CardHeader>
        <CardContent className="space-y-4">
          {isEditing && editedUser ? (
            <>
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" name="name" value={editedUser.name} onChange={handleInputChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" value={editedUser.email} onChange={handleInputChange} disabled />
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" name="subject" value={editedUser.subject || ''} onChange={handleInputChange} />
              </div>
            </>
          ) : (
            <>
              <div className="flex justify-between items-center p-2 rounded-md">
                <span className="text-muted-foreground">Name</span>
                <span className="font-medium">{user.name}</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-md">
                <span className="text-muted-foreground">Email</span>
                <span className="font-medium">{user.email}</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-md">
                <span className="text-muted-foreground">Role</span>
                <span className="font-medium capitalize">{user.role}</span>
              </div>
              {user.subject && (
                <div className="flex justify-between items-center p-2 rounded-md">
                  <span className="text-muted-foreground">Subject</span>
                  <span className="font-medium">{user.subject}</span>
                </div>
              )}
            </>
          )}
        </CardContent>
        {isEditing && (
          <CardFooter className="justify-end gap-2">
            <Button variant="outline" onClick={handleEditToggle}>
                <X />
                Cancel
            </Button>
            <Button onClick={handleSave}>
                <Save />
                Save Changes
            </Button>
          </CardFooter>
        )}
      </Card>
    </div>
  );
}
