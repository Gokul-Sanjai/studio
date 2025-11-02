'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { DUMMY_TEACHER } from "@/lib/data";
import type { User } from '@/lib/definitions';
import { Edit, Save, X } from 'lucide-react';

export default function ProfilePage() {
  const [user, setUser] = useState<User>(DUMMY_TEACHER);
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState<User>(user);
  const { toast } = useToast();

  const handleEditToggle = () => {
    if (isEditing) {
      // If canceling, reset editedUser to the saved user state
      setEditedUser(user);
    }
    setIsEditing(!isEditing);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditedUser({ ...editedUser, [name]: value });
  };

  const handleSave = () => {
    setUser(editedUser);
    setIsEditing(false);
    toast({
      title: "Profile Updated",
      description: "Your profile information has been saved successfully.",
      className: "bg-accent text-accent-foreground"
    });
  };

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
          {isEditing ? (
            <>
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" name="name" value={editedUser.name} onChange={handleInputChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" value={editedUser.email} onChange={handleInputChange} />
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
