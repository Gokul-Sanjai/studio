'use client';

import { useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useFieldArray } from 'react-hook-form';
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
import { DUMMY_STUDENTS } from '@/lib/data';
import { PlusCircle, X } from 'lucide-react';

const markSchema = z.object({
  subject: z.string().min(1, { message: "Subject name is required." }),
  iat1: z.coerce.number().min(0).max(100).optional(),
  iat2: z.coerce.number().min(0).max(100).optional(),
});

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }),
  rollNo: z.string().min(1, { message: 'Roll number is required.' }),
  attendance: z.coerce.number().min(0).max(100),
  remarks: z.string().optional(),
  marks: z.array(markSchema)
});

const defaultSubjects = ['Mathematics', 'Science', 'English', 'History'];

type StudentFormDialogProps = {
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  student: Student | null;
  onSave: (studentData: any) => void; // Using any for simplicity with form data
};

export function StudentFormDialog({ isOpen, setOpen, student, onSave }: StudentFormDialogProps) {
  const { toast } = useToast()
  
  const defaultMarks = defaultSubjects.map(subject => ({ subject, iat1: 0, iat2: 0 }));
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      rollNo: '',
      attendance: 80,
      remarks: '',
      marks: defaultMarks
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "marks",
  });

  useEffect(() => {
    if (student) {
      form.reset({
        ...student,
        marks: student.marks.length > 0 ? student.marks.map(m => ({ ...m, iat1: m.iat1 || 0, iat2: m.iat2 || 0 })) : defaultMarks,
      });
    } else {
      form.reset({
        name: '',
        email: '',
        rollNo: '',
        attendance: 80,
        remarks: '',
        marks: defaultMarks,
      });
    }
  }, [student, form, isOpen]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    const studentData = {
        ...student,
        ...values,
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
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{student ? 'Edit Student' : 'Add New Student'}</DialogTitle>
          <DialogDescription>
            {student ? 'Make changes to the student profile here.' : 'Add a new student to your list.'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
            <div className="grid grid-cols-2 gap-4">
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
            </div>

            <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                            <Input type="email" placeholder="student@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />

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
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-medium text-sm">Marks</h4>
                <Button 
                  type="button" 
                  variant="outline" 
                  size="sm" 
                  onClick={() => append({ subject: '', iat1: 0, iat2: 0 })}>
                  <PlusCircle className="mr-2 h-4 w-4" /> Add Subject
                </Button>
              </div>
              <div className="space-y-4">
                {fields.map((field, index) => (
                    <div key={field.id} className="grid grid-cols-1 sm:grid-cols-4 items-center gap-4 p-3 rounded-md border">
                        <FormField
                          control={form.control}
                          name={`marks.${index}.subject`}
                          render={({ field }) => (
                            <FormItem className="col-span-1 sm:col-span-4 lg:col-span-2">
                              <FormLabel className="sm:hidden">Subject</FormLabel>
                              <FormControl>
                                <div className="relative">
                                    <Input placeholder="Subject Name" {...field} />
                                    <Button type="button" variant="ghost" size="icon" className="absolute right-0 top-0 h-full text-muted-foreground hover:text-destructive" onClick={() => remove(index)}>
                                        <X className="h-4 w-4" />
                                    </Button>
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <div className="col-span-1 sm:col-span-2 lg:col-span-1">
                          <FormField
                            control={form.control}
                            name={`marks.${index}.iat1`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-xs text-muted-foreground">IAT1</FormLabel>
                                <FormControl>
                                  <Input type="number" placeholder="0" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                        <div className="col-span-1 sm:col-span-2 lg:col-span-1">
                          <FormField
                            control={form.control}
                            name={`marks.${index}.iat2`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-xs text-muted-foreground">IAT2</FormLabel>
                                <FormControl>
                                  <Input type="number" placeholder="0" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                    </div>
                ))}
              </div>
            </div>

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
            <DialogFooter className="sticky bottom-0 bg-background pt-4 pb-0 -mb-4">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit">Save Changes</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
