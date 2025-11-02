import type { Student, User } from '@/lib/definitions';

export const DUMMY_STUDENTS: Student[] = [
  {
    studentId: 'stud_1',
    name: 'Alice Johnson',
    email: 'alice.j@example.com',
    rollNo: '101',
    attendance: 95,
    marks: [
      { subject: 'Mathematics', iat1: 80, iat2: 88 },
      { subject: 'Science', iat1: 85, iat2: 92 },
      { subject: 'English', iat1: 82, iat2: 85 },
      { subject: 'History', iat1: 88, iat2: 90 },
    ],
    remarks: 'Excellent progress this semester. Keep up the great work!',
  },
  {
    studentId: 'stud_2',
    name: 'Bob Smith',
    email: 'bob.s@example.com',
    rollNo: '102',
    attendance: 80,
    marks: [
      { subject: 'Mathematics', iat1: 78, iat2: 72 },
      { subject: 'Science', iat1: 70, iat2: 65 },
      { subject: 'English', iat1: 80, iat2: 78 },
      { subject: 'History', iat1: 75, iat2: 70 },
    ],
    remarks: 'Needs to focus more on Science. Attendance could be improved.',
  },
  {
    studentId: 'stud_3',
    name: 'Charlie Brown',
    email: 'charlie.b@example.com',
    rollNo: '103',
    attendance: 98,
    marks: [
      { subject: 'Mathematics', iat1: 90, iat2: 95 },
      { subject: 'Science', iat1: 92, iat2: 98 },
      { subject: 'English', iat1: 88, iat2: 91 },
      { subject: 'History', iat1: 90, iat2: 94 },
    ],
    remarks: 'A very diligent and bright student.',
  },
  {
    studentId: 'stud_4',
    name: 'Diana Prince',
    email: 'diana.p@example.com',
    rollNo: '104',
    attendance: 88,
    marks: [
      { subject: 'Mathematics', iat1: 75, iat2: 78 },
      { subject: 'Science', iat1: 80, iat2: 85 },
      { subject: 'English', iat1: 78, iat2: 82 },
      { subject: 'History', iat1: 75, iat2: 79 },
    ],
    remarks: 'Good performance overall. Showing consistent improvement.',
  },
    {
    studentId: 'stud_5',
    name: 'Ethan Hunt',
    email: 'ethan.h@example.com',
    rollNo: '105',
    attendance: 91,
    marks: [
      { subject: 'Physics', iat1: 82, iat2: 85 },
      { subject: 'Chemistry', iat1: 85, iat2: 88 },
      { subject: 'Mathematics', iat1: 88, iat2: 90 },
      { subject: 'Computer Science', iat1: 90, iat2: 92 },
    ],
    remarks: 'Strong analytical skills. Excels in practical applications.',
  },
];

export const DUMMY_LOGGED_IN_STUDENT: Student = DUMMY_STUDENTS[0];

export const DUMMY_TEACHER: User = {
    userId: 'teach_123',
    name: 'Mr. John Doe',
    email: 'john.doe@example.com',
    role: 'teacher',
    subject: 'Mathematics'
};

export const DUMMY_LOGGED_IN_STUDENT_USER: User = {
    userId: 'stud_1',
    name: 'Alice Johnson',
    email: 'alice.j@example.com',
    role: 'student'
}
