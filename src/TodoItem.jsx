import React, { useState } from 'react';

function TodoItem({ todo, index, toggleComplete, editTodoText, deleteTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  // Initialize data payloads for tracking element index during item drag actions
  const handleDragStart = (e) => {
    e.dataTransfer.setData('text/plain', index);
  };

  const handleSave = () => {
    if (editText.trim() === '') {
      deleteTodo(todo.id);
    } else {
      editTodoText(todo.id, editText.trim());
      setIsEditing(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  return (
    <div
      className={`todo-item ${todo.completed ? 'completed' : ''}`}
      draggable
      onDragStart={handleDragStart}
    >
      {/* Visual Grab Handle indicator */}
      <span className="drag-handle">⋮⋮</span>

      <input
        type="checkbox"
        className="todo-checkbox"
        checked={todo.completed}
        onChange={() => toggleComplete(todo.id)}
      />

      <div className="todo-text-container">
        {isEditing ? (
          <input
            type="text"
            className="edit-input"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        ) : (
          <span 
            className="todo-text" 
            onDoubleClick={() => setIsEditing(true)}
          >
            {todo.text}
          </span>
        )}
      </div>

      <div className="todo-actions">
        {isEditing ? (
          <button onClick={handleSave} className="btn-save" title="Save changes">💾</button>
        ) : (
          <button onClick={() => setIsEditing(true)} className="btn-edit" title="Edit task">✏️</button>
        )}
        <button onClick={() => deleteTodo(todo.id)} className="btn-delete" title="Delete task">❌</button>
      </div>
    </div>
  );
}

export default TodoItem;