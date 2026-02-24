import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTask, deleteFirstTask } from '../features/todo/todoSlice';

function Todo() {
  const [title, setTitle] = useState('');
  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.todos.tasks);

  const handleAdd = () => {
    if (!title.trim()) return;

    dispatch(
      addTask({
        title: title,
        status: 'pending',
      })
    );

    setTitle('');
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Redux Todo List</h2>

      <input
        type="text"
        placeholder="Enter Task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button onClick={handleAdd}>Add Task</button>
      <button onClick={() => dispatch(deleteFirstTask())}>
        Delete First Task
      </button>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            {task.title} - {task.status}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;