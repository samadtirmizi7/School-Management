import { useEffect, useState } from "react";
import GroupIcon from "@mui/icons-material/Group";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import SchoolIcon from "@mui/icons-material/School";
import {
  Box,
  Card,
  CardContent,
  Container,
  Stack,
  Typography,
} from "@mui/material";
import { useAuth } from "../context/AuthContext";
import { subscribeToStudents } from "../services/studentService";

const DashboardPage = () => {
  const { currentUser } = useAuth();
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const unsubscribe = subscribeToStudents(setStudents);
    return unsubscribe;
  }, []);

  const cards = [
    {
      title: "Total Students",
      value: students.length,
      icon: <GroupIcon color="primary" sx={{ fontSize: 34 }} />,
      description: "Live count from Realtime Database",
    },
    {
      title: "Classes Covered",
      value: new Set(students.map((student) => student.className)).size,
      icon: <SchoolIcon color="secondary" sx={{ fontSize: 34 }} />,
      description: "Unique classes in records",
    },
    {
      title: "Quick Action",
      value: "Add New",
      icon: <PersonAddIcon sx={{ fontSize: 34, color: "#2563eb" }} />,
      description: "Create student records instantly",
    },
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Stack spacing={1} sx={{ mb: 4 }}>
        <Typography variant="h4">Dashboard</Typography>
        <Typography color="text.secondary">
          Welcome, {currentUser?.email}. Here is a quick overview of your school
          management system.
        </Typography>
      </Stack>

      <Box
        sx={{
          display: "grid",
          gap: 3,
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(3, minmax(0, 1fr))",
          },
        }}
      >
        {cards.map((card) => (
          <Card
            key={card.title}
            elevation={0}
            sx={{
              height: "100%",
              border: "1px solid",
              borderColor: "divider",
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.96), rgba(248,250,252,0.9))",
            }}
          >
            <CardContent>
              <Stack spacing={2}>
                <Box>{card.icon}</Box>
                <Typography variant="h5">{card.value}</Typography>
                <Typography variant="h6">{card.title}</Typography>
                <Typography color="text.secondary">{card.description}</Typography>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Container>
  );
};

export default DashboardPage;
