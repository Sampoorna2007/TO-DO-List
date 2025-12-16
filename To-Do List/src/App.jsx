import { useState } from "react";
import "./App.css";     // link to the CSS file

function App() {
  const [task, setTask] = useState("");      // current input
  const [tasks, setTasks] = useState([]);    // list of tasks

  // Add task
  const addTask = () => {
    if (task.trim() !== "") {
      setTasks([...tasks, task]);
      setTask(""); // clear input
    }
  };

  // Delete task by index
  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div className="container">
      <h1>My To-Do List</h1>

      {/* Input and Button */}
      <input
        type="text"
        value={task}
        placeholder="Enter a task"
        onChange={(e) => setTask(e.target.value)}
        className="input-box"
      />
      <button onClick={addTask} className="add-button">
        Add
      </button>

      {/* Task List */}
      <ul className="task-list">
        {tasks.map((t, index) => (
          <li key={index}>
            {t}{" "}
            <button onClick={() => deleteTask(index)} className="delete-button">
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
