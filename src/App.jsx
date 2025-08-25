import { useState, useEffect } from "react";

import Header from "./components/Header.jsx";
import CardBoard from "./components/CardBoard.jsx";
import './App.css'

const App = () => {
  const [form, setForm] = useState(() => {
    // Load from localStorage or use default initial state
    const saved = localStorage.getItem("taskForm");
    // Convert data from string back to original type
    return saved ? JSON.parse(saved) : {
    input: "",        // initial input
    tasks: [],        // initial list of tasks
    description: "",  // initial textarea
    status: null,     // initial status
  }});

  // Save to localStorage whenever form changes. Must be converted into strings only and convert it back with JSON.parse() to be usable
  useEffect(() => {
    localStorage.setItem("taskForm", JSON.stringify(form));
  }, [form]);

  // Delete a task by index
  // When trashbin icon clicked --> index = taskIndex. Index is assigned when map() the task. This value is passed as argument in handleDelete inside <TaskCard/>. From there, once clicked, it it goes directly to the function below here 
  const handleDelete = (taskIndex) => {
    setForm((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((_task, i) => i !== taskIndex),          // keep array in sync
    }));
  };

  return (
    <main className="main">
      <Header form={form} setForm={setForm}/>
      <CardBoard handleDelete={handleDelete} form={form} />
    </main>
  );
};

export default App;