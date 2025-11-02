'use client';

import * as React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { MoreHorizontal, PlusCircle, Search, ArrowUp, ArrowDown, Eye } from 'lucide-react';
import type { Student } from '@/lib/definitions';
import { StudentFormDialog } from './student-form-dialog';
import { DeleteConfirmationDialog } from './delete-confirmation-dialog';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { addDocumentNonBlocking, deleteDocumentNonBlocking, updateDocumentNonBlocking, useFirestore, WithId } from '@/firebase';
import { collection, doc } from 'firebase/firestore';

type StudentTableProps = {
  students: WithId<Student>[];
};

const getStudentProgress = (marks: Student['marks']) => {
    if (!marks || marks.length === 0) return { progress: 'N/A', iat1: 'N/A', iat2: 'N/A' };
    
    const totalIAT1 = marks.reduce((acc, m) => acc + (m.iat1 || 0), 0);
    const totalIAT2 = marks.reduce((acc, m) => acc + (m.iat2 || 0), 0);
    const avgIAT1 = totalIAT1 / marks.length;
    const avgIAT2 = totalIAT2 / marks.length;

    if (avgIAT2 > avgIAT1) {
        return { progress: 'Inclined', iat1: avgIAT1.toFixed(0), iat2: avgIAT2.toFixed(0) };
    } else if (avgIAT2 < avgIAT1) {
        return { progress: 'Declined', iat1: avgIAT1.toFixed(0), iat2: avgIAT2.toFixed(0) };
    } else {
        return { progress: 'Steady', iat1: avgIAT1.toFixed(0), iat2: avgIAT2.toFixed(0) };
    }
}


export default function StudentTable({ students }: StudentTableProps) {
  const [searchTerm, setSearchTerm] = React.useState('');
  const firestore = useFirestore();
  
  const [isFormOpen, setFormOpen] = React.useState(false);
  const [isDeleteOpen, setDeleteOpen] = React.useState(false);
  const [selectedStudent, setSelectedStudent] = React.useState<WithId<Student> | null>(null);

  const handleAdd = () => {
    setSelectedStudent(null);
    setFormOpen(true);
  };
  
  const handleEdit = (student: WithId<Student>) => {
    setSelectedStudent(student);
    setFormOpen(true);
  };

  const handleDelete = (student: WithId<Student>) => {
    setSelectedStudent(student);
    setDeleteOpen(true);
  }

  const handleSave = (studentData: Omit<Student, 'id'>) => {
    const studentsCollection = collection(firestore, 'students');
    if (selectedStudent) {
        // Update existing student
        const studentDocRef = doc(firestore, 'students', selectedStudent.id);
        updateDocumentNonBlocking(studentDocRef, studentData);
    } else {
        // Add new student
        addDocumentNonBlocking(studentsCollection, studentData);
    }
    setSelectedStudent(null);
  };

  const confirmDelete = () => {
    if (selectedStudent) {
        const studentDocRef = doc(firestore, 'students', selectedStudent.id);
        deleteDocumentNonBlocking(studentDocRef);
        setSelectedStudent(null);
    }
  }

  const filteredStudents = students
    .filter(student => 
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        student.rollNo.includes(searchTerm)
    );

  return (
    <>
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search by name or roll no..."
            className="pl-8"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <Button onClick={handleAdd}>
            <PlusCircle className="mr-2 h-4 w-4" /> Add Student
          </Button>
        </div>
      </div>
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead className="hidden sm:table-cell">Roll No</TableHead>
              <TableHead>IAT1 (Avg)</TableHead>
              <TableHead>IAT2 (Avg)</TableHead>
              <TableHead>Progress</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredStudents.length > 0 ? filteredStudents.map((student) => {
              const { progress, iat1, iat2 } = getStudentProgress(student.marks);
              return (
              <TableRow key={student.id}>
                <TableCell className="font-medium">{student.name}</TableCell>
                <TableCell className="hidden sm:table-cell">{student.rollNo}</TableCell>
                <TableCell>{iat1}</TableCell>
                <TableCell>{iat2}</TableCell>
                <TableCell>
                  <Badge variant={progress === 'Inclined' ? 'default' : progress === 'Declined' ? 'destructive' : 'secondary'} className="capitalize">
                      {progress === 'Inclined' && <ArrowUp className="mr-1 h-3 w-3" />}
                      {progress === 'Declined' && <ArrowDown className="mr-1 h-3 w-3" />}
                      {progress}
                  </Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem asChild>
                        <Link href={`/teacher/student/${student.id}`}>
                            <Eye className="mr-2 h-4 w-4" /> View Details
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem onSelect={() => handleEdit(student)}>Edit</DropdownMenuItem>
                      <DropdownMenuItem onSelect={() => handleDelete(student)}>Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            )}) : (
              <TableRow>
                <TableCell colSpan={6} className="text-center h-24">
                  No students found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>
      <StudentFormDialog 
        isOpen={isFormOpen}
        setOpen={setFormOpen}
        student={selectedStudent}
        onSave={handleSave}
      />
      <DeleteConfirmationDialog
        isOpen={isDeleteOpen}
        setOpen={setDeleteOpen}
        onConfirm={confirmDelete}
      />
    </>
  );
}
