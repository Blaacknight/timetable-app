// server/server.js

const express = require('express');
const cors = require('cors');
const courses = require('./timetableData');

console.log(`${courses.length} courses loaded successfully.`);

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// API Endpoints

// 1. Get all available subjects
app.get('/api/subjects', (req, res) => {
  const subjectList = courses.map(course => ({
    code: course.code,
    name: course.name,
  }));
  res.json(subjectList);
});

// 2. Get the timetable for selected subjects
app.post('/api/timetable', (req, res) => {
  const { subjects } = req.body; // Expects an array of subject codes, e.g., ["BDA", "PDC"]

  if (!subjects || !Array.isArray(subjects)) {
    return res.status(400).json({ error: 'Please provide a list of subjects.' });
  }

  const timetable = courses.filter(course => subjects.includes(course.code));
  res.json(timetable);
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});