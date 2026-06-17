import React, { useState, useEffect } from 'react';
import TodoItem from './TodoItem';
import './index.css';

function App() {
  // Lazy state initialization to read from localStorage only once when component mounts
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('react_modular_todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  const [inputValue, setInputValue] = useState('');

  // Side-effect hook to sync any updates to the todos state into browser localstorage
  useEffect(() => {
    localStorage.setItem('react_modular_todos', JSON.stringify(todos));
  }, [todos]);

  // CREATE Feature
  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newTodo = {
      id: Date.now().toString(),
      text: inputValue.trim(),
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInputValue('');
  };

  // UPDATE Feature: Completing items
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // UPDATE Feature: Modifying raw text
  const editTodoText = (id, newText) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };

  // DELETE Feature
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // DRAG & DROP: Prevent default browser behavior to enable dropping elements
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  // DRAG & DROP: Reorder positions in the state array based on dropped element indices
  const handleDrop = (e, targetIndex) => {
    const sourceIndex = e.dataTransfer.getData('text/plain');
    if (sourceIndex === '') return;

    const updatedTodos = [...todos];
    const [movedTodo] = updatedTodos.splice(Number(sourceIndex), 1);
    updatedTodos.splice(targetIndex, 0, movedTodo);

    setTodos(updatedTodos);
  };

  return (
    <div className="app-container">
      <div className="todo-box">
        <h2>Task Manager</h2>
        
        {/* Input Submission Form */}
        <form onSubmit={handleAddTodo} className="todo-form">
          <input
            type="text"
            placeholder="Add a new task..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button type="submit">Add</button>
        </form>

        {/* Dynamic List Render vs Empty State */}
        {todos.length === 0 ? (
          <p className="empty-state">No tasks left! Add some above.</p>
        ) : (
          <div className="todo-list">
            {todos.map((todo, index) => (
              <div
                key={todo.id}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, index)}
              >
                <TodoItem
                  todo={todo}
                  index={index}
                  toggleComplete={toggleComplete}
                  editTodoText={editTodoText}
                  deleteTodo={deleteTodo}
                />
              </div>
            ))}
          </div>
        )}
        
        {todos.length > 0 && (
          <div className="todo-footer">
            <span>Total tasks: {todos.length}</span>
            <span>Drag tasks to reorder them</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;