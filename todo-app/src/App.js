import React, { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");       // Input value
  const [todos, setTodos] = useState([]);     // List of tasks

  // Add new task
  const addTask = () => {
    if (task.trim() === "") return;   // ignore empty
    setTodos([...todos, { text: task, completed: false }]);
    setTask("");  // clear input
  };

  // Toggle strike-through when task completed
  const toggleComplete = (index) => {
    const updatedTodos = [...todos];
    updatedTodos[index].completed = !updatedTodos[index].completed;
    setTodos(updatedTodos);
  };

  // Delete a task
  const deleteTask = (index) => {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
  };

  return (
    <div className="App">
      <h1>✅ To-Do List (React Hooks)</h1>

      <div className="input-container">
        <input
          type="text"
          value={task}
          placeholder="Enter new task..."
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      <ul>
        {todos.map((todo, index) => (
          <li key={index} className={todo.completed ? "completed" : ""}>
            <span onClick={() => toggleComplete(index)}>{todo.text}</span>
            <button className="delete" onClick={() => deleteTask(index)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
