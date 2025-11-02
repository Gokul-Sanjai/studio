'use client';

import Link from 'next/link';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AppLogo } from '../icons';
import { useToast } from '@/hooks/use-toast';
import { useAuth, useFirestore } from '@/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

const formSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email.' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
});

type LoginFormProps = {
  role: 'teacher' | 'student';
};

export function LoginForm({ role }: LoginFormProps) {
  const [isClient, setIsClient] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const auth = useAuth();
  const firestore = useFirestore();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      // Try to sign in first
      const userCredential = await signInWithEmailAndPassword(auth, values.email, values.password);
      const user = userCredential.user;
      
      if (role === 'teacher') {
        router.push('/teacher/dashboard');
      } else {
        router.push(`/student/dashboard?studentId=${user.uid}`);
      }
    } catch (error: any) {
      if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
        // If user doesn't exist, create a new one
        try {
          const userCredential = await createUserWithEmailAndPassword(auth, values.email, values.password);
          const user = userCredential.user;
          const userDocRef = doc(firestore, 'users', user.uid);

          // Create user document in Firestore
          await setDoc(userDocRef, {
            id: user.uid,
            name: values.email.split('@')[0], // Default name
            email: user.email,
            role: role,
            ...(role === 'teacher' && { subject: 'Not Assigned' }) // Default subject for teachers
          });

          toast({
            title: "Account Created",
            description: "Your new account has been created successfully.",
            className: "bg-accent text-accent-foreground"
          });

          // Redirect after successful creation
          if (role === 'teacher') {
            router.push('/teacher/dashboard');
          } else {
            router.push(`/student/dashboard?studentId=${user.uid}`);
          }
        } catch (creationError: any) {
          console.error("Account creation failed:", creationError);
          toast({
            variant: "destructive",
            title: "Sign-Up Failed",
            description: creationError.message || "Could not create your account.",
          });
        }
      } else {
        console.error("Login failed:", error);
        toast({
          variant: "destructive",
          title: "Login Failed",
          description: error.message || "An unknown error occurred.",
        });
      }
    }
  }

  if (!isClient) {
    // Render nothing on the server
    return null;
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <div className="flex justify-center items-center mb-4">
            <AppLogo className="h-12 w-12 text-primary" />
        </div>
        <CardTitle className="text-2xl font-headline">
          {role === 'teacher' ? 'Teacher Login / Sign Up' : 'Student Login / Sign Up'}
        </CardTitle>
        <CardDescription>
          Enter your credentials to log in or sign up.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="name@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="••••••••" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">
              Login or Sign Up
            </Button>
          </form>
        </Form>
        <div className="mt-4 text-center text-sm">
          <Link href="/" className="underline">
            Back to Home
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
