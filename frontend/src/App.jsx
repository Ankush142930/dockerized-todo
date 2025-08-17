import { useEffect, useState } from 'react';
import './App.css';
import axios from 'axios';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

function App() {
  //State initialization
  const [todos, setTodos] = useState([]);

  //Base URL declaration
  const baseURL = import.meta.env.VITE_API_URL;

  //Populating the todos state upon every reload
  useEffect(() => {
    axios
      .get(baseURL)
      .then((res) => setTodos(res.data))
      .catch((err) => console.error(`Error fetching the todos: ${err}`));
  }, []);

  //Handler Functions
  //Add todo handler function
  const addTodo = (text) => {
    axios
      .post(baseURL, { text })
      .then((res) => setTodos([...todos, res.data]))
      .catch((err) => console.error(`Error while adding todo: ${err}`));
  };

  //Toggle todo handler function
  const toggleTodo = (id) => {
    axios
      .patch(`${baseURL}/${id}`)
      .then((res) => setTodos(todos.map((t) => (t._id === id ? res.data : t))))
      .catch((err) => console.error(`Error while updating todo: ${err}`));
  };

  //Delete todo handler function
  const deleteTodo = (id) => {
    axios
      .delete(`${baseURL}/${id}`)
      .then(() => setTodos(todos.filter((t) => t._id !== id)))
      .catch((err) => console.error(`Error while deleting todo: ${err}`));
  };

  return (
    <div
      style={{ maxWidth: '750px', margin: '2rem auto', textAlign: 'center' }}
    >
      <h1>Dockerized Todo ✅ App</h1>
      <TodoForm addTodo={addTodo} />
      <TodoList todos={todos} toggleTodo={toggleTodo} deleteTodo={deleteTodo} />
    </div>
  );
}

export default App;
