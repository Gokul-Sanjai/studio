export type User = {
  userId: string;
  name: string;
  email: string;
  role: 'teacher' | 'student';
  subject?: string;
};

export type Mark = {
  subject: string;
  iat1?: number;
  iat2?: number;
};

export type Student = {
  studentId: string;
  name: string;
  email: string;
  rollNo: string;
  attendance: number;
  marks: Mark[];
  remarks: string;
};
