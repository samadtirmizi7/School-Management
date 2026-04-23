import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

const classOptions = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];
const sectionOptions = ["A", "B", "C", "D"];

const StudentForm = ({
  initialValues = {
    name: "",
    age: "",
    className: "",
    section: "",
    guardianName: "",
    contactNumber: "",
    address: "",
  },
  title,
  submitLabel,
  onSubmit,
  loading = false,
}) => {
  const [formData, setFormData] = useState(initialValues);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (
      !formData.name.trim() ||
      !formData.age ||
      !formData.className ||
      !formData.section ||
      !formData.guardianName.trim() ||
      !formData.contactNumber.trim() ||
      !formData.address.trim()
    ) {
      setError("Please fill in all student details.");
      return;
    }

    try {
      await onSubmit({
        name: formData.name.trim(),
        age: Number(formData.age),
        className: formData.className,
        section: formData.section,
        guardianName: formData.guardianName.trim(),
        contactNumber: formData.contactNumber.trim(),
        address: formData.address.trim(),
      });
    } catch (submitError) {
      setError(submitError.message || "Something went wrong.");
    }
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 3, md: 4 },
        border: "1px solid",
        borderColor: "divider",
      }}
    >
      <Stack spacing={3}>
        <Box>
          <Typography variant="h5" gutterBottom>
            {title}
          </Typography>
          <Typography color="text.secondary">
            Manage student information with a simple and clean form.
          </Typography>
        </Box>

        {error && <Alert severity="error">{error}</Alert>}

        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={2.5}>
            <TextField
              label="Student Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              label="Age"
              name="age"
              type="number"
              value={formData.age}
              onChange={handleChange}
              fullWidth
              inputProps={{ min: 3, max: 25 }}
            />

            <TextField
              select
              label="Class"
              name="className"
              value={formData.className}
              onChange={handleChange}
              fullWidth
            >
              {classOptions.map((className) => (
                <MenuItem key={className} value={className}>
                  Class {className}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              select
              label="Section"
              name="section"
              value={formData.section}
              onChange={handleChange}
              fullWidth
            >
              {sectionOptions.map((section) => (
                <MenuItem key={section} value={section}>
                  Section {section}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              label="Guardian Name"
              name="guardianName"
              value={formData.guardianName}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              label="Contact Number"
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              label="Address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              fullWidth
              multiline
              minRows={3}
            />

            <Button type="submit" variant="contained" size="large" disabled={loading}>
              {submitLabel}
            </Button>
          </Stack>
        </Box>
      </Stack>
    </Paper>
  );
};

export default StudentForm;
