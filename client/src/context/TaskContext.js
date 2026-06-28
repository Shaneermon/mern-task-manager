import React, { createContext, useContext, useReducer, useCallback } from 'react';
import * as api from '../api/tasks';

const TaskContext = createContext();

const initialState = {
  tasks: [],
  stats: { total: 0, completed: 0, highPriority: 0, overdue: 0 },
  loading: false,
  error: null,
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'SET_TASKS':
      return { ...state, tasks: action.payload, loading: false };
    case 'SET_STATS':
      return { ...state, stats: action.payload };
    case 'ADD_TASK':
      return { ...state, tasks: [action.payload, ...state.tasks] };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((t) => (t._id === action.payload._id ? action.payload : t)),
      };
    case 'DELETE_TASK':
      return { ...state, tasks: state.tasks.filter((t) => t._id !== action.payload) };
    default:
      return state;
  }
}

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const loadTasks = useCallback(async (filters = {}) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const { data } = await api.fetchTasks(filters);
      dispatch({ type: 'SET_TASKS', payload: data.data });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.response?.data?.message || 'Failed to load tasks' });
    }
  }, []);

  const loadStats = useCallback(async () => {
    try {
      const { data } = await api.fetchStats();
      dispatch({ type: 'SET_STATS', payload: data.data });
    } catch (err) {
      console.error('Stats error:', err);
    }
  }, []);

  const addTask = async (taskData) => {
    const { data } = await api.createTask(taskData);
    dispatch({ type: 'ADD_TASK', payload: data.data });
    loadStats();
    return data.data;
  };

  const editTask = async (id, taskData) => {
    const { data } = await api.updateTask(id, taskData);
    dispatch({ type: 'UPDATE_TASK', payload: data.data });
    loadStats();
  };

  const toggleTask = async (id) => {
    const { data } = await api.toggleTask(id);
    dispatch({ type: 'UPDATE_TASK', payload: data.data });
    loadStats();
  };

  const removeTask = async (id) => {
    await api.deleteTask(id);
    dispatch({ type: 'DELETE_TASK', payload: id });
    loadStats();
  };

  return (
    <TaskContext.Provider value={{ ...state, loadTasks, loadStats, addTask, editTask, toggleTask, removeTask }}>
      {children}
    </TaskContext.Provider>
  );
}

export const useTaskContext = () => useContext(TaskContext);
