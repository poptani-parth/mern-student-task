import React, { useState } from "react";

const TaskForm = ({ onAdd }) => {
  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title);
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-3">
      <div className="input-group input-group-lg shadow-sm rounded-pill overflow-hidden">
        <input
          type="text"
          className="form-control border-0 ps-4 bg-light"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button className="btn btn-primary px-4 fw-bold" type="submit">
          <i className="fas fa-plus"></i>
        </button>
      </div>
    </form>
  );
};

export default TaskForm;    