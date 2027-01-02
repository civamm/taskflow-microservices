
import { useEffect, useState } from 'react'
import './App.css'
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  type Task,
} from './services/taskService'

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')

  const completedTasks = tasks.filter(task => task.completed).length
  const pendingTasks = tasks.length - completedTasks

  useEffect(() => {
    loadTasks()
  }, [])

  async function loadTasks() {
    try {
      const data = await getTasks()
      setTasks(data)
      setError('')
    } catch {
      setError('Unable to load tasks. Please check the backend services.')
    }
  }

  async function addTask() {
    if (!title.trim()) return

    try {
      const newTask = await createTask(title, description)
      setTasks(previousTasks => [...previousTasks, newTask])
      setTitle('')
      setDescription('')
      setShowForm(false)
      setError('')
    } catch {
      setError('Failed to create task. Please try again.')
    }
  }

  async function toggleTask(task: Task) {
    try {
      const updatedTask = await updateTask({
        ...task,
        completed: !task.completed,
      })

      setTasks(previousTasks =>
        previousTasks.map(item =>
          item.id === task.id ? updatedTask : item
        )
      )
      setError('')
    } catch {
      setError('Failed to update task.')
    }
  }

  async function removeTask(id: number) {
    try {
      await deleteTask(id)
      setTasks(previousTasks =>
        previousTasks.filter(task => task.id !== id)
      )
      setError('')
    } catch {
      setError('Failed to delete task.')
    }
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>TaskFlow</h2>
        <nav>
          <a className="active" href="#">Dashboard</a>
          <a href="#">My Tasks</a>
          <a href="#">Notifications</a>
        </nav>
      </aside>

      <main className="main-content">
        <header className="header">
          <div>
            <h1>Dashboard</h1>
            <p>Manage your tasks in one place.</p>
          </div>
          <button
            className="add-button"
            onClick={() => setShowForm(!showForm)}
          >
            + Add Task
          </button>
        </header>

        {error && <p className="error-message">{error}</p>}

        {showForm && (
          <section className="task-form">
            <h2>Create New Task</h2>
            <input
              type="text"
              placeholder="Enter task title"
              value={title}
              onChange={event => setTitle(event.target.value)}
            />
            <textarea
              placeholder="Enter task description"
              value={description}
              onChange={event => setDescription(event.target.value)}
            />
            <div className="form-actions">
              <button className="add-button" onClick={addTask}>
                Save Task
              </button>
              <button
                className="cancel-button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
          </section>
        )}

        <section className="stats">
          <div className="stat-card">
            <p>Total Tasks</p>
            <h2>{tasks.length}</h2>
          </div>
          <div className="stat-card">
            <p>Completed</p>
            <h2>{completedTasks}</h2>
          </div>
          <div className="stat-card">
            <p>Pending</p>
            <h2>{pendingTasks}</h2>
          </div>
        </section>

        <section className="tasks-section">
          <h2>My Tasks</h2>

          {tasks.length === 0 ? (
            <div className="empty-state">
              <h3>No tasks yet</h3>
              <p>Your tasks will appear here.</p>
            </div>
          ) : (
            <div className="task-list">
              {tasks.map(task => (
                <div className="task-item" key={task.id}>
                  <div className="task-details">
                    <h3 className={task.completed ? 'completed' : ''}>
                      {task.title}
                    </h3>
                    <p>{task.description}</p>
                  </div>

                  <div className="task-actions">
                    <button
                      className="complete-button"
                      onClick={() => toggleTask(task)}
                    >
                      {task.completed ? 'Undo' : 'Complete'}
                    </button>
                    <button
                      className="delete-button"
                      onClick={() => removeTask(task.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default App
