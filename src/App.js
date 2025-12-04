import React, { useState, useEffect } from "react";
import { subscribeUser } from "./pushNotification.js";

function App() {
  const [tasks, setTasks] = useState(() => JSON.parse(localStorage.getItem("tasks")) || []);
  const [task, setTask] = useState("");
  const [image, setImage] = useState(null);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    fetch("https://dummyjson.com/image/400x200/008080/ffffff?text=Hello+Peter")
      .then((response) => response.blob()) // Convert response to blob
      .then((blob) => {
        console.log("Fetched image blob:", blob);
        setImage(URL.createObjectURL(blob)); // Create a local URL for the blob
      }); // fetch("https://dummyjson.com/todos")
    //   .then((res) => res.json())
    //   .then(console.log);
  }, [tasks]);

  const addTask = () => {
    if (task) {
      setTasks([...tasks, task]);
      setTask("");
    }
  };

  return (
    <div style={{ padding: 20, maxWidth: 500, margin: "auto" }}>
      <h1>PWA To-Do</h1>
      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Add task"
        style={{ padding: 8, width: "70%" }}
      />
      <button onClick={addTask} style={{ padding: 8, marginLeft: 10 }}>
        Add
      </button>
      <img src={image} alt="Fetched" />
      <ul>
        {tasks.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>

      <p>App ini bisa offline!</p>

      <button onClick={subscribeUser} style={{ padding: 10, marginTop: 20 }}>
        Enable Push Notification
      </button>
    </div>
  );
}

export default App;
