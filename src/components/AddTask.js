import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/todoSlice";

const AddTask = () => {
  const [desc, setDesc] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!desc) return;
    dispatch(addTask({ id: Date.now(), description: desc, isDone: false }));
    setDesc("");
  };

  return (
    <div>
      <input 
        type="text" 
        value={desc} 
        onChange={e => setDesc(e.target.value)} 
        placeholder="Add new task" 
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
};

export default AddTask;
