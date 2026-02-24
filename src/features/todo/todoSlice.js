import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  tasks: [],
};

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.tasks.push({
        title: action.payload.title,
        status: action.payload.status,
      });
    },
    deleteFirstTask: (state) => {
      if (state.tasks.length > 0) {
        state.tasks.shift();
      }
    },
  },
});

export const { addTask, deleteFirstTask } = todoSlice.actions;
export default todoSlice.reducer;