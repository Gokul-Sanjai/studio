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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { MoreHorizontal, PlusCircle, Search, FileDown } from 'lucide-react';
import type { Student } from '@/lib/definitions';
import { StudentFormDialog } from './student-form-dialog';
import { DeleteConfirmationDialog } from './delete-confirmation-dialog';

type StudentTableProps = {
  students: Student[];
};

export default function StudentTable({ students: initialStudents }: StudentTableProps) {
  const [students, setStudents] = React.useState(initialStudents);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [classFilter, setClassFilter] = React.useState('all');
  
  const [isFormOpen, setFormOpen] = React.useState(false);
  const [isDeleteOpen, setDeleteOpen] = React.useState(false);
  const [selectedStudent, setSelectedStudent] = React.useState<Student | null>(null);

  const handleAdd = () => {
    setSelectedStudent(null);
    setFormOpen(true);
  };
  
  const handleEdit = (student: Student) => {
    setSelectedStudent(student);
    setFormOpen(true);
  };

  const handleDelete = (student: Student) => {
    setSelectedStudent(student);
    setDeleteOpen(true);
  }

  const handleSave = (studentData: Student) => {
    if (selectedStudent) {
        // Update existing student
        setStudents(students.map(s => s.studentId === studentData.studentId ? studentData : s));
    } else {
        // Add new student
        const newStudent = { ...studentData, studentId: `stud_${students.length + 1}` };
        setStudents([...students, newStudent]);
    }
    setSelectedStudent(null);
  };

  const confirmDelete = () => {
    if (selectedStudent) {
        setStudents(students.filter(s => s.studentId !== selectedStudent.studentId));
        setSelectedStudent(null);
    }
  }

  const uniqueClasses = ['all', ...Array.from(new Set(initialStudents.map(s => s.class)))];

  const filteredStudents = students
    .filter(student => 
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        student.rollNo.includes(searchTerm)
    )
    .filter(student => classFilter === 'all' || student.class === classFilter);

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
          <Select value={classFilter} onValueChange={setClassFilter}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Filter by class" />
            </SelectTrigger>
            <SelectContent>
              {uniqueClasses.map(c => <SelectItem key={c} value={c}>{c === 'all' ? 'All Classes' : `Class ${c}`}</SelectItem>)}
            </SelectContent>
          </Select>
          <Button onClick={() => alert("PDF export functionality not implemented.")} variant="outline" className="hidden sm:flex">
            <FileDown className="mr-2 h-4 w-4" /> Export PDF
          </Button>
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
              <TableHead>Class</TableHead>
              <TableHead>Attendance</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredStudents.length > 0 ? filteredStudents.map((student) => (
              <TableRow key={student.studentId}>
                <TableCell className="font-medium">{student.name}</TableCell>
                <TableCell className="hidden sm:table-cell">{student.rollNo}</TableCell>
                <TableCell>{student.class}</TableCell>
                <TableCell>{student.attendance}%</TableCell>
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
                      <DropdownMenuItem onSelect={() => handleEdit(student)}>Edit</DropdownMenuItem>
                      <DropdownMenuItem onSelect={() => handleDelete(student)}>Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            )) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center h-24">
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
