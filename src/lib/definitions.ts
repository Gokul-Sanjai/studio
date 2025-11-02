export type User = {
  userId: string;
  name: string;
  email: string;
  role: 'teacher' | 'student';
};

export type Mark = {
  subject: string;
  score: number;
};

export type Student = {
  studentId: string;
  name: string;
  rollNo: string;
  class: string;
  attendance: number;
  marks: Mark[];
  remarks: string;
};
