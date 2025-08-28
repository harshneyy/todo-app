// src/components/TodoList.js
import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const API_BASE = "http://localhost:5000/api/todos";

function TodoList() {
    const [todos, setTodos] = useState([]);
    const [input, setInput] = useState("");
    const { logout } = useContext(AuthContext);

    useEffect(() => {
        fetchTodos();
    }, []);

    const fetchTodos = async () => {
        const { data } = await axios.get(API_BASE);
        setTodos(data);
    };

    const addTodo = async () => {
        if (!input) return;
        const { data } = await axios.post(API_BASE, { task: input });
        setTodos([...todos, data]);
        setInput("");
    };

    // ... (toggleComplete and deleteTodo functions remain the same as before)
    const toggleComplete = async (id) => {
        const { data } = await axios.put(`${API_BASE}/${id}`);
        setTodos(todos.map(todo => (todo._id === id ? data : todo)));
    };

    const deleteTodo = async (id) => {
        await axios.delete(`${API_BASE}/${id}`);
        setTodos(todos.filter(todo => todo._id !== id));
    };


    return (
        <div className="App">
            <button onClick={logout} style={{ float: 'right' }}>Logout</button>
            <h1>My To-Do List</h1>
            <div className="input-area">
                <input
                    type="text"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    placeholder="Add a new task..."
                />
                <button onClick={addTodo}>Add</button>
            </div>
            <div className="todo-list">
                {todos.map(todo => (
                    <div key={todo._id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                        <p onClick={() => toggleComplete(todo._id)}>{todo.task}</p>
                        <button className="delete-btn" onClick={() => deleteTodo(todo._id)}>X</button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default TodoList;