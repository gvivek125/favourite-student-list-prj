import React, { useContext } from "react";
import { Routes, Route, Link } from "react-router-dom";
import StudentList from "./pages/StudentList";
import FavouriteStudents from "./pages/FavouriteStudents";
import { StudentContext } from "./context/StudentContext";

function App() {
  const { message } = useContext(StudentContext);

  return (
    <div className="container">
      <h1 className="dashboard-title">Students Dashboard</h1>

      <nav className="navbar">
        <Link to="/">Student List</Link>
        <Link to="/favourites">Favourite Students</Link>
      </nav>

      {/* Toast Popup */}
      {message && <div className="toast">{message}</div>}

      <Routes>
        <Route path="/" element={<StudentList />} />
        <Route path="/favourites" element={<FavouriteStudents />} />
        
      </Routes>
    </div>
  );
}

export default App;