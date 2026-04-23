import {
  get,
  onValue,
  push,
  ref,
  remove,
  serverTimestamp,
  set,
  update,
} from "firebase/database";
import { db } from "../firebase/config";

const studentsRef = ref(db, "students");

export const subscribeToStudents = (callback, onError) => {
  return onValue(
    studentsRef,
    (snapshot) => {
      const studentsData = snapshot.val() || {};
      const students = Object.entries(studentsData)
        .map(([id, student]) => ({
          id,
          ...student,
        }))
        .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

      callback(students);
    },
    (error) => {
      if (onError) {
        onError(error);
      }
    }
  );
};

export const createStudent = async (studentData) => {
  const newStudentRef = push(studentsRef);

  await set(newStudentRef, {
    ...studentData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return newStudentRef.key;
};

export const getStudentById = async (id) => {
  const studentRef = ref(db, `students/${id}`);
  const studentSnapshot = await get(studentRef);

  if (!studentSnapshot.exists()) {
    return null;
  }

  return {
    id,
    ...studentSnapshot.val(),
  };
};

export const updateStudent = async (id, studentData) => {
  const studentRef = ref(db, `students/${id}`);

  await update(studentRef, {
    ...studentData,
    updatedAt: serverTimestamp(),
  });
};

export const deleteStudentById = async (id) => {
  const studentRef = ref(db, `students/${id}`);
  await remove(studentRef);
};

export const checkDatabaseConnection = async () => {
  await get(studentsRef);
  return true;
};
