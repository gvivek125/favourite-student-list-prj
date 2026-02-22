import React, { useContext, useState } from "react";
import { StudentContext } from "../context/StudentContext";

function StudentList() {
  const { addToFavourite } = useContext(StudentContext);

  const [students, setStudents] = useState([
    { id: 1, name: "Vivek", roll: "101" },
    { id: 2, name: "Kalyan", roll: "102" },
    { id: 3, name: "Benito", roll: "103" },
    { id: 4, name: "Hariram", roll: "104" },
  ]);

  const [newName, setNewName] = useState("");
  const [newRoll, setNewRoll] = useState("");

  const handleAddStudent = () => {
    if (newName.trim() === "" || newRoll.trim() === "") return;

    const newStudent = {
      id: students.length + 1,
      name: newName,
      roll: newRoll,
    };

    setStudents([...students, newStudent]);
    setNewName("");
    setNewRoll("");
  };

  return (
    <div>
      <h2>Student List</h2>

      {/* Student Cards */}
      {students.map((student) => (
        <div key={student.id} className="card">
          <p><strong>Name:</strong> {student.name}</p>
          <p><strong>Roll No:</strong> {student.roll}</p>
          <button onClick={() => addToFavourite(student)}>
            Add to Favourite
          </button>
        </div>
      ))}

      {/* Add Student Form */}
      <div className="add-form">
        <h3>Add New Student</h3>
        <input
          type="text"
          placeholder="Enter Name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter Roll No"
          value={newRoll}
          onChange={(e) => setNewRoll(e.target.value)}
        />
        <button onClick={handleAddStudent}>Add Student</button>
      </div>
    </div>
  );
}

export default StudentList;