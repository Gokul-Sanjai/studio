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
  // id is the document ID in Firestore, not a field in the document
  name: string;
  email: string;
  rollNo: string;
  attendance: number;
  marks: Mark[];
  remarks: string;
};
