import React from "react";

const TaskList = ({ tasks, onUpdate, onDelete }) => {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-5 text-muted">
        <i className="fas fa-clipboard-check fa-3x mb-3 opacity-25"></i>
        <p className="mb-0">No tasks yet. Add one above!</p>
      </div>
    );
  }

  return (
    <>
      <style>
        {`
          .task-item {
            transition: all 0.2s ease;
            animation: slideIn 0.4s ease-out forwards;
            opacity: 0;
          }
          .task-item:hover {
            transform: translateY(-3px);
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05) !important;
          }
          @keyframes slideIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
      <div className="d-flex flex-column gap-3">
        {tasks.map((task, index) => (
        <div
          key={task._id}
          className={`task-item p-4 rounded-4 border d-flex justify-content-between align-items-center ${
            task.status === "Completed" ? "bg-light opacity-75" : "bg-white shadow-sm border-light"
          }`}
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <div className="d-flex align-items-center">
            <span className="me-3">
              {task.status === "Completed" ? (
                <i className="fas fa-check-circle text-success fs-4"></i>
              ) : (
                <i className="far fa-circle text-secondary fs-4"></i>
              )}
            </span>
            <span
              className={`fw-bold fs-5 ${
                task.status === "Completed"
                  ? "text-decoration-line-through text-muted"
                  : "text-dark"
              }`}
            >
              {task.title}
            </span>
          </div>
          <div className="d-flex gap-2">
            {task.status !== "Completed" && (
              <button
                className="btn btn-success px-4 py-2 rounded-pill fw-bold shadow-sm"
                onClick={() => onUpdate(task._id)}
              >
                <i className="fas fa-check me-2"></i>Done
              </button>
            )}
            <button
              className="btn btn-outline-danger px-3 py-2 rounded-pill shadow-sm"
              onClick={() => onDelete(task._id)}
            >
              <i className="fas fa-trash"></i>
            </button>
          </div>
        </div>
      ))}
    </div>
    </>
  );
};

export default TaskList;