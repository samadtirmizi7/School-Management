import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Alert, Container, Skeleton, Stack } from "@mui/material";
import StudentForm from "../components/StudentForm";
import { useAlert } from "../context/AlertContext";
import { getStudentById, updateStudent } from "../services/studentService";

const EditStudentPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const { showAlert } = useAlert();

  useEffect(() => {
    const loadStudent = async () => {
      const studentData = await getStudentById(id);

      if (!studentData) {
        setNotFound(true);
        setLoading(false);
        return;
      }

      setStudent({
        name: studentData.name || "",
        age: studentData.age || "",
        className: studentData.className || "",
        section: studentData.section || "",
        guardianName: studentData.guardianName || "",
        contactNumber: studentData.contactNumber || "",
        address: studentData.address || "",
      });
      setLoading(false);
    };

    loadStudent();
  }, [id]);

  const handleUpdateStudent = async (studentData) => {
    setSubmitLoading(true);

    try {
      await updateStudent(id, studentData);
      showAlert(
        "Student updated successfully in Firebase Realtime Database.",
        "success"
      );
      navigate("/students");
    } catch (error) {
      showAlert(error.message || "Student update failed.", "error");
      throw error;
    } finally {
      setSubmitLoading(false);
    }
  };

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Stack spacing={2}>
          <Skeleton variant="rounded" height={80} />
          <Skeleton variant="rounded" height={240} />
        </Stack>
      </Container>
    );
  }

  if (notFound) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="warning">Student record not found.</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <StudentForm
        title="Edit Student"
        submitLabel={submitLoading ? "Updating..." : "Update Student"}
        initialValues={student}
        onSubmit={handleUpdateStudent}
        loading={submitLoading}
      />
    </Container>
  );
};

export default EditStudentPage;
