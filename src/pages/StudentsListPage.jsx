import { useEffect, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import {
  Alert,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Container,
  IconButton,
  MenuItem,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { useAlert } from "../context/AlertContext";
import {
  checkDatabaseConnection,
  deleteStudentById,
  subscribeToStudents,
} from "../services/studentService";

const StudentsListPage = () => {
  const [students, setStudents] = useState([]);
  const [listenerError, setListenerError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [classFilter, setClassFilter] = useState("");
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [firebaseStatus, setFirebaseStatus] = useState(
    "Checking Firebase Realtime Database..."
  );
  const { showAlert } = useAlert();

  useEffect(() => {
    const verifyDatabase = async () => {
      try {
        await checkDatabaseConnection();
        setFirebaseStatus("Connected to Firebase Realtime Database");
      } catch (error) {
        setFirebaseStatus("Unable to connect to Firebase Realtime Database");
      }
    };

    verifyDatabase();

    const unsubscribe = subscribeToStudents(setStudents, (error) => {
      setListenerError(error.message || "Unable to read students from Firebase.");
      setFirebaseStatus("Realtime sync failed");
    });

    return unsubscribe;
  }, []);

  const handleDelete = async () => {
    if (!studentToDelete) {
      return;
    }

    try {
      await deleteStudentById(studentToDelete.id);
      showAlert("Student deleted successfully from Firebase.", "success");
    } catch (error) {
      showAlert(error.message || "Student delete failed.", "error");
    } finally {
      setStudentToDelete(null);
    }
  };

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.guardianName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.contactNumber?.includes(searchTerm);

    const matchesClass = classFilter ? student.className === classFilter : true;

    return matchesSearch && matchesClass;
  });

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", md: "center" }}
        sx={{ mb: 3 }}
      >
        <Stack spacing={0.8}>
          <Typography variant="h4">Students List</Typography>
          <Typography color="text.secondary">
            All records update in real time from Firebase Realtime Database.
          </Typography>
          <Chip
            label={firebaseStatus}
            color={
              firebaseStatus === "Connected to Firebase Realtime Database"
                ? "success"
                : "warning"
            }
            sx={{ alignSelf: "flex-start", mt: 1 }}
          />
        </Stack>

        <Button
          component={RouterLink}
          to="/students/add"
          variant="contained"
          onClick={() => showAlert("Opening Add Student form.", "info")}
        >
          Add Student
        </Button>
      </Stack>

      {listenerError && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {listenerError}
        </Alert>
      )}

      <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 3 }}>
        <TextField
          label="Search by student, guardian, or contact"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          fullWidth
        />
        <TextField
          select
          label="Filter by Class"
          value={classFilter}
          onChange={(event) => setClassFilter(event.target.value)}
          sx={{ minWidth: { xs: "100%", md: 200 } }}
        >
          <MenuItem value="">All Classes</MenuItem>
          {["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"].map((className) => (
            <MenuItem key={className} value={className}>
              Class {className}
            </MenuItem>
          ))}
        </TextField>
      </Stack>

      <TableContainer
        component={Paper}
        elevation={0}
        sx={{ border: "1px solid", borderColor: "divider" }}
      >
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Age</TableCell>
              <TableCell>Class</TableCell>
              <TableCell>Guardian</TableCell>
              <TableCell>Contact</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <TableRow key={student.id} hover>
                  <TableCell>{student.name}</TableCell>
                  <TableCell>{student.age}</TableCell>
                  <TableCell>
                    Class {student.className} - {student.section}
                  </TableCell>
                  <TableCell>{student.guardianName}</TableCell>
                  <TableCell>{student.contactNumber}</TableCell>
                  <TableCell align="right">
                    <IconButton
                      component={RouterLink}
                      to={`/students/edit/${student.id}`}
                      color="primary"
                      onClick={() => showAlert("Opening student editor.", "info")}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      onClick={() => setStudentToDelete(student)}
                      color="error"
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No students matched the current search or filter.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={Boolean(studentToDelete)} onClose={() => setStudentToDelete(null)}>
        <DialogTitle>Delete Student</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete {studentToDelete?.name}? This action
            removes the student from Firebase Realtime Database.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => {
              showAlert("Delete cancelled.", "info");
              setStudentToDelete(null);
            }}
          >
            Cancel
          </Button>
          <Button color="error" variant="contained" onClick={handleDelete}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default StudentsListPage;
