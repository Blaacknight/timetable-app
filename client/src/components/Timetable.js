// client/src/components/Timetable.js

import React from 'react';
import jsPDF from 'jspdf';
// 1. Change the import to get the autoTable function directly
import autoTable from 'jspdf-autotable';

const Timetable = ({ timetableData }) => {
  const handleDownload = () => {
    const doc = new jsPDF();
    doc.text("Your Personalized Timetable", 14, 20);
    const tableColumns = ["Subject", "Day", "Time", "Location", "Faculty"];
    const tableRows = allSlots.map(slot => [
      slot.name,
      slot.day,
      slot.time,
      slot.location,
      slot.faculty,
    ]);

    // 2. Call autoTable as a function, passing the doc object in
    autoTable(doc, {
      head: [tableColumns],
      body: tableRows,
      startY: 30,
      headStyles: { fillColor: [52, 152, 219] },
      styles: { cellPadding: 3, fontSize: 9 },
    });

    doc.save('My_Timetable.pdf');
  };
  
  if (timetableData.length === 0) {
    return (
      <div>
        <h2>Your Timetable</h2>
        <p>Select subjects to see your timetable.</p>
      </div>
    );
  }

  const allSlots = timetableData.flatMap(course =>
    course.schedule.map(slot => ({
      ...slot,
      name: course.name,
      faculty: course.faculty,
      code: course.code,
    }))
  );

  const dayOrder = { MON: 1, TUE: 2, WED: 3, THU: 4, FRI: 5, SAT: 6 };

  const getSortableTime = (timeStr) => {
    const [time, modifier] = timeStr.split(' ');
    let [hours, minutes] = time.split(':').map(Number);
    if (modifier === 'PM' && hours < 12) hours += 12;
    if (modifier === 'AM' && hours === 12) hours = 0;
    return hours * 100 + minutes;
  };

  allSlots.sort((a, b) => {
    const dayComparison = dayOrder[a.day] - dayOrder[b.day];
    if (dayComparison !== 0) return dayComparison;
    const startTimeA = a.time.split('-')[0].trim();
    const startTimeB = b.time.split('-')[0].trim();
    return getSortableTime(startTimeA) - getSortableTime(startTimeB);
  });

  return (
    <div className="timetable-container">
      <div className="timetable-header">
        <h2>Your Timetable</h2>
        <button onClick={handleDownload} className="download-btn">
          Download PDF
        </button>
      </div>
      <table className="timetable-table">
        <thead>
          <tr>
            <th>Subject</th>
            <th>Day</th>
            <th>Time</th>
            <th>Location</th>
            <th>Faculty</th>
          </tr>
        </thead>
        <tbody>
          {allSlots.map((slot, index) => (
            <tr key={`${slot.code}-${index}`}>
              <td>{slot.name}</td>
              <td>{slot.day}</td>
              <td>{slot.time}</td>
              <td>{slot.location}</td>
              <td>{slot.faculty}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Timetable;