import type { Student, User } from '@/lib/definitions';

export const DUMMY_STUDENTS: Student[] = [
  {
    studentId: 'stud_1',
    name: 'Alice Johnson',
    rollNo: '101',
    class: '10A',
    attendance: 95,
    marks: [
      { subject: 'Mathematics', score: 88 },
      { subject: 'Science', score: 92 },
      { subject: 'English', score: 85 },
      { subject: 'History', score: 90 },
    ],
    remarks: 'Excellent progress this semester. Keep up the great work!',
  },
  {
    studentId: 'stud_2',
    name: 'Bob Smith',
    rollNo: '102',
    class: '10A',
    attendance: 80,
    marks: [
      { subject: 'Mathematics', score: 72 },
      { subject: 'Science', score: 65 },
      { subject: 'English', score: 78 },
      { subject: 'History', score: 70 },
    ],
    remarks: 'Needs to focus more on Science. Attendance could be improved.',
  },
  {
    studentId: 'stud_3',
    name: 'Charlie Brown',
    rollNo: '103',
    class: '10B',
    attendance: 98,
    marks: [
      { subject: 'Mathematics', score: 95 },
      { subject: 'Science', score: 98 },
      { subject: 'English', score: 91 },
      { subject: 'History', score: 94 },
    ],
    remarks: 'A very diligent and bright student.',
  },
  {
    studentId: 'stud_4',
    name: 'Diana Prince',
    rollNo: '104',
    class: '10B',
    attendance: 88,
    marks: [
      { subject: 'Mathematics', score: 78 },
      { subject: 'Science', score: 85 },
      { subject: 'English', score: 82 },
      { subject: 'History', score: 79 },
    ],
    remarks: 'Good performance overall. Showing consistent improvement.',
  },
    {
    studentId: 'stud_5',
    name: 'Ethan Hunt',
    rollNo: '105',
    class: '11A',
    attendance: 91,
    marks: [
      { subject: 'Physics', score: 85 },
      { subject: 'Chemistry', score: 88 },
      { subject: 'Mathematics', score: 90 },
      { subject: 'Computer Science', score: 92 },
    ],
    remarks: 'Strong analytical skills. Excels in practical applications.',
  },
];

export const DUMMY_LOGGED_IN_STUDENT: Student = DUMMY_STUDENTS[0];

export const DUMMY_TEACHER: User = {
    userId: 'teach_123',
    name: 'Mr. John Doe',
    email: 'john.doe@example.com',
    role: 'teacher'
};

export const DUMMY_LOGGED_IN_STUDENT_USER: User = {
    userId: 'stud_1',
    name: 'Alice Johnson',
    email: 'alice.j@example.com',
    role: 'student'
}
