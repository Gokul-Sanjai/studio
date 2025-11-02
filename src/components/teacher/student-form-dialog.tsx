'use client';

import { useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { useToast } from "@/hooks/use-toast"

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { Student } from '@/lib/definitions';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  rollNo: z.string().min(1, { message: 'Roll number is required.' }),
  class: z.string().min(1, { message: 'Class is required.' }),
  attendance: z.coerce.number().min(0).max(100),
  remarks: z.string().optional(),
});

type StudentFormDialogProps = {
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  student: Student | null;
  onSave: (studentData: any) => void; // Using any for simplicity with form data
};

export function StudentFormDialog({ isOpen, setOpen, student, onSave }: StudentFormDialogProps) {
  const { toast } = useToast()
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      rollNo: '',
      class: '',
      attendance: 80,
      remarks: '',
    },
  });

  useEffect(() => {
    if (student) {
      form.reset(student);
    } else {
      form.reset({
        name: '',
        rollNo: '',
        class: '',
        attendance: 80,
        remarks: '',
      });
    }
  }, [student, form, isOpen]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    const studentData = {
        ...student,
        ...values,
        // Mock marks data as it's not in the form
        marks: student?.marks || [],
    };
    onSave(studentData);
    setOpen(false);
    toast({
      title: "Success!",
      description: `Student details have been ${student ? 'updated' : 'added'}.`,
      variant: "default",
      className: "bg-accent text-accent-foreground"
    })
  }

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{student ? 'Edit Student' : 'Add New Student'}</DialogTitle>
          <DialogDescription>
            {student ? 'Make changes to the student profile here.' : 'Add a new student to your class list.'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="John Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="rollNo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Roll No.</FormLabel>
                    <FormControl>
                      <Input placeholder="101" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="class"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Class</FormLabel>
                    <FormControl>
                      <Input placeholder="10A" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
                control={form.control}
                name="attendance"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Attendance (%)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="95" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            <FormField
                control={form.control}
                name="remarks"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Remarks</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Any comments on the student..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit">Save Changes</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
