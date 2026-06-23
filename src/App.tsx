import { TodoForm } from './components/TodoForm';
import { TodoList } from './components/TodoList';
import './App.css';

function App() {
  return (
    <div className="todo-app-container">
      <main className="todo-card">
        <header className="todo-header">
          <h1 className="todo-title">RTK Query</h1>
          <p className="todo-subtitle">
            Application using React, Redux Toolkit Query and TypeScript
          </p>
        </header>
        <TodoForm />
        <TodoList />
      </main>
    </div>
  );
}

export default App;
