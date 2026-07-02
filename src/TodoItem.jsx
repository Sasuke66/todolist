import React, { useState } from 'react';
import TodoEdit from './TodoEdit';

function TodoItem({ todo, index, completeTodo, removeTodo, editTodo }) {
  const [isEditing, setIsEditing] = useState(false);

  if (isEditing) {
    return <TodoEdit todo={todo} index={index} editTodo={editTodo} setIsEditing={setIsEditing} />;
  }

  return (
    <div className="todo-item">
      {isEditing ? (
        <TodoEdit
          todo={todo}
          index={index}
          editTodo={editTodo}
          setIsEditing={setIsEditing}
        />
      ) : (
        <span className="todo-item"
          style={{ textDecoration: todo.isCompleted ? 'line-through' : '' }}
          onClick={() => completeTodo(index)}
        >
          {todo.text}</span>
      )}
      <div>
        <button className="edit-button" onClick={() => setIsEditing(true)}>Edit</button>
        <button className="remove-button" onClick={() => removeTodo(index)}>Remove</button>
      </div>
    </div>
  );
}

export default TodoItem;
