import { useState } from 'react';

const TodoForm = ({ addTodo }) => {
  //State Initialization
  const [text, setText] = useState('');

  //Submit handler function
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim()) return;
    addTodo(text);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter todo item"
        style={{ padding: '0.5rem', width: '70%' }}
      />
      <button type="submit" style={{ marginLeft: '0.5rem', padding: '0.5rem' }}>
        Add
      </button>
    </form>
  );
};
export default TodoForm;
