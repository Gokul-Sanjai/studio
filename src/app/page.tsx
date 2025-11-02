import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { GraduationCap, User, Wrench } from "lucide-react";
import { AppLogo } from "@/components/icons";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-8">
      <div className="text-center mb-12">
        <div className="flex justify-center items-center mb-4">
          <AppLogo className="h-16 w-16 text-primary" />
        </div>
        <h1 className="text-5xl font-bold font-headline text-foreground">
          Welcome to AcademiaTrack
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Your modern solution for tracking student academic performance, connecting teachers and students for a better learning experience.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        <Card className="hover:shadow-xl transition-shadow duration-300">
          <CardHeader className="items-center text-center p-8">
            <div className="p-4 bg-primary/10 rounded-full mb-4">
              <Wrench className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="font-headline text-2xl">Teacher Portal</CardTitle>
            <CardDescription className="pt-2">
              Manage student records, track performance, and provide feedback.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center pb-8">
            <Button asChild size="lg">
              <Link href="/login/teacher">Teacher Login</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-xl transition-shadow duration-300">
          <CardHeader className="items-center text-center p-8">
            <div className="p-4 bg-primary/10 rounded-full mb-4">
              <User className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="font-headline text-2xl">Student Portal</CardTitle>
            <CardDescription className="pt-2">
              View your academic progress, attendance, and teacher remarks.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center pb-8">
            <Button asChild size="lg">
              <Link href="/login/student">Student Login</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
       <footer className="mt-16 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} AcademiaTrack. All rights reserved.</p>
      </footer>
    </main>
  );
}
