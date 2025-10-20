import axios from 'axios';
import { Fragment, useEffect, useState } from 'react';

const App = () => {
  const [tasks, setTasks] = useState([]);
  
  const [state, setState] = useState({
    task: '',
    category: '',
  });

  const getTasks = () => {
    axios.get('http://localhost:5000/tasks')
    .then(({data}) => setTasks(data));
  }

  useEffect(() => {
    getTasks();
  }, []);

  const onAddTask = (state) => {
    axios.post('http://localhost:5000/tasks', state)
      .then(() => {
        getTasks();
        console.log('Успешно добавлено');
        setState({ task: '', category: '' });
      })
      .catch(e => console.error('Ошибка при добавлении задачи:', e));
  };

  const onTaskChange = (e) => {
    const { name, value } = e.target;
    setState(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <>

    <div>
      <input
        type="text"
        name="task"
        placeholder="Введите задачу"
        value={state.task}
        onChange={onTaskChange}
      />

      <select
        name="category"
        value={state.category}
        onChange={onTaskChange}
      >
        <option value="">Выберите категорию</option>
        <option value="easy">Easy</option>
        <option value="medium">Medium</option>
        <option value="hard">Hard</option>
      </select>

      <button onClick={() => onAddTask(state)}>Добавить задачу</button>
    </div>
    <div>
      {tasks.map((task) => {
        return <h2 key={task.id}>{task.task}</h2>
      })}
    </div>
    </>
      
  );
};

export default App;
