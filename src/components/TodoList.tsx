import React from 'react';
import {
  useGetTodosQuery,
  useUpdateTodoMutation,
  useDeleteTodoMutation,
} from '../features/apiSlice';
import type { Todo } from '../types/todo';

export const TodoList: React.FC = () => {
  const { data: todos = [], isLoading, isError, error } = useGetTodosQuery();
  const [updateTodo] = useUpdateTodoMutation();
  const [deleteTodo] = useDeleteTodoMutation();

  const handleToggle = async (todo: Todo) => {
    try {
      await updateTodo({
        ...todo,
        completed: !todo.completed,
      }).unwrap();
    } catch (err) {
      console.error('Failed to update todo:', err);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTodo(id).unwrap();
    } catch (err) {
      console.error('Failed to delete todo:', err);
    }
  };

  if (isLoading) {
    return (
      <div className="todo-status-container">
        <div className="loading-spinner"></div>
        <p className="status-text">Супоришҳо боргузорӣ шуда истодаанд...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="todo-status-container error-status">
        <p className="status-text">Хатогӣ рух дод: {JSON.stringify(error)}</p>
      </div>
    );
  }

  if (todos.length === 0) {
    return (
      <div className="todo-status-container empty-status">
        <p className="status-text">Рӯйхати супоришҳо холӣ аст. Ягон супориш илова кунед!</p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo: Todo) => (
        <li 
          key={todo.id} 
          className={`todo-item ${todo.completed ? 'todo-completed' : ''}`}
        >
          <div className="todo-item-content">
            <label className="checkbox-container">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleToggle(todo)}
                className="todo-checkbox"
              />
              <span className="checkmark"></span>
            </label>
            <span className="todo-text">{todo.text}</span>
          </div>
          
          <button
            onClick={() => handleDelete(todo.id)}
            className="todo-delete-btn"
            aria-label="Нест кардани супориш"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              <line x1="10" y1="11" x2="10" y2="17"></line>
              <line x1="14" y1="11" x2="14" y2="17"></line>
            </svg>
          </button>
        </li>
      ))}
    </ul>
  );
};
