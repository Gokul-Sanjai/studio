import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DUMMY_TEACHER } from "@/lib/data";

export default function ProfilePage() {
  const user = DUMMY_TEACHER;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-headline">My Profile</h1>
        <p className="text-muted-foreground">
          View and manage your profile information.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Profile Details</CardTitle>
          <CardDescription>Your personal information.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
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
        </CardContent>
      </Card>
    </div>
  );
}
