export interface Student {
  studentId: string;
  studentName: string;
  sex: 'Male' | 'Female';
  age: number;
  grade: string;
  createdAt: any;
}

export interface Result {
  id: string;
  studentId: string;
  studentName: string;
  grade: string;
  subject: string;
  semester1: number;
  semester2: number;
  subjectAverage: number;
  semester1Total: number;
  semester1Average: number;
  semester1Rank: number;
  semester1Status: string;
  semester2Total: number;
  semester2Average: number;
  semester2Rank: number;
  semester2Status: string;
  finalTotal: number;
  finalAverage: number;
  finalRank: number;
  finalStatus: string;
  publishStatus: boolean;
  updatedAt: any;
}

export interface Subject {
  subjectName: string;
  assignedGrade: string;
}
