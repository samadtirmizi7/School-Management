import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container } from "@mui/material";
import StudentForm from "../components/StudentForm";
import { useAlert } from "../context/AlertContext";
import { createStudent } from "../services/studentService";

const AddStudentPage = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { showAlert } = useAlert();

  const handleCreateStudent = async (studentData) => {
    setLoading(true);

    try {
      await createStudent(studentData);
      showAlert("Student saved successfully to Firebase Realtime Database.", "success");
      navigate("/students");
    } catch (error) {
      showAlert(
        error.message ||
          "Student could not be saved to Firebase Realtime Database.",
        "error"
      );
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <StudentForm
        title="Add Student"
        submitLabel={loading ? "Saving..." : "Save Student"}
        onSubmit={handleCreateStudent}
        loading={loading}
      />
    </Container>
  );
};

export default AddStudentPage;
