import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import Hello from './Hello';
import './App.css';

function TodoApp() {
  const [task, setTask] = useState('');
  const [todos, setTodos] = useState([{ id: Date.now(), text: '洗濯' }]);

  const addTask = () => {
    if (task.trim() === '') {
      return;
    }

    setTodos([...todos, { id: Date.now(), text: task }]);
    setTask('');
  };

  return (
    <>
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={addTask}>追加</button>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.text}</li>
        ))}
      </ul>
    </>
  );
}

function App() {
  return (
    <>
      <TodoApp />
      <Hello />
    </>
  );
}

export default App;
