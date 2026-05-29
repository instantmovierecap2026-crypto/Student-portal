import { 
  collection, 
  query, 
  where, 
  getDocs, 
  doc, 
  getDoc 
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { Student, Result } from '../types';

export const getStudentById = async (studentId: string): Promise<Student | null> => {
  const path = `students/${studentId}`;
  try {
    const studentDoc = await getDoc(doc(db, 'students', studentId));
    if (!studentDoc.exists()) return null;
    return studentDoc.data() as Student;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
    return null;
  }
};

export const getResultsByStudentId = async (studentId: string): Promise<Result[]> => {
  const path = 'results';
  try {
    const q = query(
      collection(db, path),
      where('studentId', '==', studentId),
      where('publishStatus', '==', true)
    );
    const querySnapshot = await getDocs(q);
    const results: Result[] = [];
    querySnapshot.forEach((doc) => {
      results.push({ id: doc.id, ...doc.data() } as Result);
    });
    return results;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
    return [];
  }
};
