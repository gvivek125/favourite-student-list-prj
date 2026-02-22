# 📘 Favourite Student List

A React JS application that demonstrates **React Router**, **useContext (Global State Management)**, and **Dynamic UI Rendering** through a Student Dashboard.

---

## 🚀 Project Overview

The **Favourite Student List** application allows users to:

* View a list of students
* Add students to a favourite list
* Prevent duplicate entries
* Remove students from favourites
* Add new students dynamically
* Navigate between pages without reload
* View real-time popup notifications

This project demonstrates modern React concepts in a clean and professional dashboard UI.

---

## 🛠️ Technologies Used

* React JS
* React Router DOM
* useContext Hook
* useState Hook
* CSS (Responsive Design)

---

## 📂 Folder Structure
src/
 ├── context/
 │     └── StudentContext.js
 ├── pages/
 │     ├── StudentList.js
 │     └── FavouriteStudents.js
 ├── App.js
 ├── index.js
 └── App.css
```
## ✨ Features

### ✅ Student List Page

* Displays student details dynamically
* Add to Favourite button
* Add new student form at bottom

### ✅ Favourite Students Page

* Displays favourite students
* Remove option
* Shows message if no favourites added

### ✅ Global State Management

* Favourite students managed using `createContext()`
* Accessible across pages using `useContext`

### ✅ Popup Notification (Toast)

* Success message when added
* Warning for duplicate entries
* Auto-hide after 2 seconds

### ✅ Responsive UI

* Professional dashboard design
* Hover animations
* Mobile responsive layout

---

## 🧠 Concepts Covered

* React Functional Components
* React Router (Routes, Route, Link)
* Context API
* Conditional Rendering
* Dynamic Rendering using map()
* Controlled Form Inputs
* State Management
  
## 🎯 Expected Behaviour

* On project load → Student List page is displayed
* Clicking "Add to Favourite" → Student added with popup message
* Duplicate students are prevented
* Removing student updates UI instantly
* Navigation between pages happens without reload

---

## 📸 UI Preview

Students Dashboard with:

* Navigation bar
* Student cards
* Add student form
* Toast notification
* Responsive layout



