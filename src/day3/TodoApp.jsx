import React, { useState } from "react";

export default function TodoApp() {
  const [task, settask] = useState("");
  const [todos, setTodos] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const todoTask = () => {
    if (task.trim() === "") return;
    if (editIndex !== null) {
      setTodos((prevTodos) =>
        prevTodos.map((todo, index) => (index === editIndex ? task : todo)),
      );
      setEditIndex(null);
    } else {
      setTodos((prevTodos) => [...prevTodos, task]);
    }
    settask("");
  };

  const removeTask = (indexRemove) => {
    setTodos((prevTodos) =>
      prevTodos.filter((_, index) => index !== indexRemove),
    );
  };

  const editTask = (index) => {
    settask(todos[index]);
    setEditIndex(index);
  };
  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "20px auto",
        padding: "20px",
        backgroundColor: "whitesmoke",
        borderRadius: "10px",
        textAlign: "center",
      }}
    >
      <h1 style={{ textAlign: "center" }}>Todo App</h1>
      <input
        type="text"
        value={task}
        placeholder="Enter Task"
        style={{ width: "60%", padding: "8px", marginRight: "10px" }}
        onChange={(e) => settask(e.target.value)}
      />
      <button
        style={{
          backgroundColor: "green",
          color: "white",
          padding: "8px",
          fontSize: "15px",
          border: "non",
          borderRadius: "5px",
        }}
        onClick={todoTask}
      >
        {editIndex !== null ? "updated Task" : "Add Task"}
      </button>

      <ul style={{ listStyle: "none", marginTop:"10px" }}>
        {todos.map((todo, index) => (
          <li key={index} style={{ marginBottom:"10px" }}>
            {todo}
            <button
              style={{
                backgroundColor: "red",
                color: "white",
                padding: "8px",
                fontSize: "15px",
                border: "non",
                borderRadius: "5px",
                margin:"5px"
              }}
              onClick={() => removeTask(index)}
            >
              Delete
            </button>

            <button style={{backgroundColor:"blue", color:"white", padding:"10px", fontSize:"15px", border:"non" ,borderRadius:"5px", margin:"5px"}} onClick={() => editTask(index)}>Edit</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
