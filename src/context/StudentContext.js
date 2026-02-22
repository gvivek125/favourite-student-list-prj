import React, { createContext, useState } from "react";

export const StudentContext = createContext();

export const StudentProvider = ({ children }) => {
  const [favourites, setFavourites] = useState([]);
  const [message, setMessage] = useState("");

  const addToFavourite = (student) => {
    const exists = favourites.find((s) => s.id === student.id);

    if (!exists) {
      setFavourites([...favourites, student]);
      setMessage(`${student.name} added to favourites ✅`);

      setTimeout(() => {
        setMessage("");
      }, 2000);
    } else {
      setMessage("Student already in favourites ⚠️");

      setTimeout(() => {
        setMessage("");
      }, 2000);
    }
  };

  const removeFromFavourite = (id) => {
    setFavourites(favourites.filter((s) => s.id !== id));
    setMessage("Student removed ❌");

    setTimeout(() => {
      setMessage("");
    }, 2000);
  };

  return (
    <StudentContext.Provider
      value={{ favourites, addToFavourite, removeFromFavourite, message }}
    >
      {children}
    </StudentContext.Provider>
  );
};