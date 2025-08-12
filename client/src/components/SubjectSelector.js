// client/src/components/SubjectSelector.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';

const SubjectSelector = ({ selectedSubjects, setSelectedSubjects }) => {
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    axios.get('https://timetable-api-mhdsh.onrender.com/api/subjects')
    //axios.get('http://localhost:5000/api/subjects')
      .then(response => {
        setSubjects(response.data);
      })
      .catch(error => {
        console.error('There was an error fetching the subjects!', error);
      });
  }, []);

  const handleCheckboxChange = (event) => {
    const { value, checked } = event.target;
    if (checked) {
      setSelectedSubjects([...selectedSubjects, value]);
    } else {
      setSelectedSubjects(selectedSubjects.filter(subject => subject !== value));
    }
  };

  return (
    <div>
      <h2>Select Your Subjects</h2>
      <div className="subject-selector">
        {subjects.map(subject => (
          <div key={subject.code} className="subject-item">
            <input
              type="checkbox"
              id={subject.code}
              value={subject.code}
              onChange={handleCheckboxChange}
              checked={selectedSubjects.includes(subject.code)}
            />
            <label htmlFor={subject.code}>{subject.name} ({subject.code})</label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SubjectSelector;