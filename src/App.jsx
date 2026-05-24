import { useState, useEffect } from 'react';
import './index.css';

const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
    <path d="M5.5 5.5A.5.5 0 0 1 6 6v6H6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6H8a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6h1v-6z" />
    <path fillRule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z" />
  </svg>
);

function App() {
  const [tasks, setTasks] = useState(() => {
    const localData = localStorage.getItem('tasks');
    return localData ? JSON.parse(localData) : [
      { id: 1, text: 'Do coding challenges', active: true },
      { id: 2, text: 'Do coding challenges', active: false },
      { id: 3, text: 'Do coding challenges', active: false }
    ];
  });

  const [currentTab, setCurrentTab] = useState('All');
  const [newTaskText, setNewTaskText] = useState('');

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    
    const newTask = {
      id: Date.now(),
      text: newTaskText.trim(),
      active: true,
    };
    
    setTasks([...tasks, newTask]);
    setNewTaskText('');
  };

  const toggleTaskActive = (taskId) => {
    setTasks(tasks.map((task) => {
      if (task.id === taskId) {
        return { ...task, active: !task.active };
      }
      return task;
    }));
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const deleteAllCompleted = () => {
    setTasks(tasks.filter(task => task.active));
  };

  const filteredTasks = tasks.filter(task => {
    if (currentTab === 'Active') return task.active;
    if (currentTab === 'Completed') return !task.active;
    return true;
  });

  return (
    <div className="todo-app">
      <div className="header">
        <h1>#todo</h1>
      </div>
      
      <div className="tabs">
        {['All', 'Active', 'Completed'].map(tab => (
          <div 
            key={tab}
            className={`tab ${currentTab === tab ? 'active' : ''}`}
            onClick={() => setCurrentTab(tab)}
          >
            {tab}
          </div>
        ))}
      </div>

      {(currentTab === 'All' || currentTab === 'Active') && (
        <form className="add-container" onSubmit={addTask}>
          <input 
            type="text" 
            className="add-input" 
            placeholder="add details" 
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
          />
          <button type="submit" className="add-btn">Add</button>
        </form>
      )}

      <div className="task-list">
        {filteredTasks.map(task => (
          <div className="task-item" key={task.id}>
            <label className="task-label-container">
              <input 
                type="checkbox" 
                className="task-checkbox"
                checked={!task.active}
                onChange={() => toggleTaskActive(task.id)}
              />
              <span className={`task-text ${!task.active ? 'completed' : ''}`}>
                {task.text}
              </span>
            </label>
            {currentTab === 'Completed' && !task.active && (
              <div className="delete-icon" onClick={() => deleteTask(task.id)}>
                <TrashIcon />
              </div>
            )}
          </div>
        ))}
      </div>

      {currentTab === 'Completed' && tasks.some(t => !t.active) && (
        <div className="delete-all-container">
          <button className="delete-all-btn" onClick={deleteAllCompleted}>
            <TrashIcon /> delete all
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
