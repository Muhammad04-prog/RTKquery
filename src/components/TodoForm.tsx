import React, { useState } from 'react';
import { useAddTodoMutation } from '../features/apiSlice';

export const TodoForm: React.FC = () => {
  const [text, setText] = useState('');
  const [addTodo, { isLoading }] = useAddTodoMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    try {
      await addTodo({ text: text.trim(), completed: false }).unwrap();
      setText('');
    } catch (err) {
      console.error('Failed to add todo:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        placeholder="Add a todo..."
        value={text}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setText(e.target.value)}
        disabled={isLoading}
        className="todo-input"
      />
      <button 
        type="submit" 
        className="todo-submit-btn"
        disabled={isLoading || !text.trim()}
      >
        {isLoading ? <span className="spinner"></span> : 'Add'}
      </button>
    </form>
  );
};
