import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import HomePage from "./Pages/HomePage/HomePage";
import AddTaskForm from "./Components/AddTaskForm/AddTaskForm";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/tasks" replace />} />

                <Route path="/tasks" element={<HomePage />} />
                <Route path="/createTask" element={<AddTaskForm />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
