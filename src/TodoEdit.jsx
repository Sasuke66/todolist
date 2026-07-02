import React, { useState } from 'react';

function TodoEdit({ todo, index, editTodo, setIsEditing }) {
    const [value, setValue] = useState(todo.text);

    const handleChange = (e) => {
        setValue(e.target.value);
    };

    const handleSubmit = () => {
        if (value.trim() === '') return; // don't save empty text
        editTodo(index, value);
        setIsEditing(false);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSubmit();
        }
        if (e.key === 'Escape') {
            setIsEditing(false);
        }
    };

    return (
        <input
            type="text"
            className="todo-edit-input"
            value={value}
            onChange={handleChange}
            onBlur={handleSubmit}
            onKeyDown={handleKeyDown}
            autoFocus
        />
    );
}

export default TodoEdit;