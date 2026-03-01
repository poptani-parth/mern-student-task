import React, { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { getTasks, addTask, updateTask, deleteTask } from "./services/api";

function App() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAdd = async (title) => {
    await addTask({ title });
    fetchTasks();
  };

  const handleUpdate = async (id) => {
    await updateTask(id, { status: "Completed" });
    fetchTasks();
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    fetchTasks();
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-lg border-0 rounded-4" style={{ backgroundColor: "rgba(255, 255, 255, 0.95)" }}>
            <div className="card-body p-4 p-md-5">
              <div className="text-center mb-4">
                <h1 className="display-6 fw-bold text-dark">
                  <i className="fas fa-tasks text-primary me-2"></i>Task Master
                </h1>
                <p className="text-muted">Stay organized, stay productive.</p>
              </div>
              
              <TaskForm onAdd={handleAdd} />
              
              <hr className="my-4 opacity-25" />
              
              <TaskList tasks={tasks} onUpdate={handleUpdate} onDelete={handleDelete} />
            </div>
          </div>
          <div className="text-center mt-4 text-white-50 small">
            &copy; 2023 Student Task App
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;