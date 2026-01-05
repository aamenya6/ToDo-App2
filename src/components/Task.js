import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask, deleteTask } from "../redux/todoSlice";

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [newDesc, setNewDesc] = useState(task.description);

  const handleToggle = () => dispatch(toggleTask(task.id));
  const handleEditSave = () => {
    if (!newDesc.trim()) return;
    dispatch(editTask({ id: task.id, description: newDesc }));
    setIsEditing(false);
  };
  const handleCancel = () => {
    setNewDesc(task.description);
    setIsEditing(false);
  };
  const handleDelete = () => dispatch(deleteTask(task.id));

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        margin: "5px 0",
        width: "100%",
        gap: "10px",
      }}
    >
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={handleToggle}
      />

      {isEditing ? (
        <>
          <input
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            style={{ flex: 1 }}
          />
          <button onClick={handleEditSave}>Save</button>
          <button onClick={handleCancel}>Cancel</button>
        </>
      ) : (
        <>
          <span
            style={{
              flex: 1,
              textDecoration: task.isDone ? "line-through" : "none",
            }}
          >
            {task.description}
          </span>
          <button onClick={() => setIsEditing(true)}>Edit</button>
          <button onClick={handleDelete} style={{ color: "red" }}>Delete</button>
        </>
      )}
    </div>
  );
};

export default Task;
