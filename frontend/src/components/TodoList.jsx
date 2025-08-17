const TodoList = ({ todos, toggleTodo, deleteTodo }) => {
  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {todos.map((todo) => (
        <li key={todo._id} style={{ margin: '0.5rem 0' }}>
          <span
            onClick={() => toggleTodo(todo._id)}
            style={{
              textDecoration: todo.completed ? 'line-through' : 'none',
              marginRight: '1rem',
              cursor: 'pointer',
            }}
          >
            {todo.text}
          </span>
          <button onClick={() => deleteTodo(todo._id)}>❌ Delete</button>
        </li>
      ))}
    </ul>
  );
};
export default TodoList;
