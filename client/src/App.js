// client/src/App.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SubjectSelector from './components/SubjectSelector';
import Timetable from './components/Timetable';
import './App.css'; // Import our new stylesheet

function App() {
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [timetable, setTimetable] = useState([]);

  useEffect(() => {
    if (selectedSubjects.length > 0) {
      axios.post('https://timetable-api-mhdsh.onrender.com/api/timetable', { subjects: selectedSubjects })
      //axios.post('http://localhost:5000/api/timetable', { subjects: selectedSubjects })
        .then(response => {
          setTimetable(response.data);
        })
        .catch(error => {
          console.error('Error fetching timetable:', error);
        });
    } else {
      setTimetable([]);
    }
  }, [selectedSubjects]);

  return (
    <div className="app-container">
      <h1>Personalized Timetable</h1>
      <SubjectSelector
        selectedSubjects={selectedSubjects}
        setSelectedSubjects={setSelectedSubjects}
      />
      <Timetable timetableData={timetable} />
    </div>
  );
}

export default App;