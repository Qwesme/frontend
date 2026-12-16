import { useEffect, useState } from 'react'
import { listTodos, addTodo, toggleTodo, deleteTodo } from './todoApi'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    listTodos()
      .then(setTodos)
      .catch(() => setError('Could not load your to-dos.'))
      .finally(() => setLoading(false))
  }, [])

  async function attempt(action) {
    setError(null)
    try {
      await action()
    } catch {
      setError('Something went wrong. Please try again.')
    }
  }

  function handleAdd(event) {
    event.preventDefault()
    const text = title.trim()
    if (!text) return
    attempt(async () => {
      const todo = await addTodo(text)
      setTodos((prev) => [...prev, todo])
      setTitle('')
    })
  }

  function handleToggle(id) {
    attempt(async () => {
      const updated = await toggleTodo(id)
      setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)))
    })
  }

  function handleDelete(id) {
    attempt(async () => {
      await deleteTodo(id)
      setTodos((prev) => prev.filter((t) => t.id !== id))
    })
  }

  return (
    <main className="app">
      <h1>To-do</h1>

      <form className="add-form" onSubmit={handleAdd}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs doing?"
          aria-label="New to-do"
        />
        <button type="submit" disabled={!title.trim()}>
          Add
        </button>
      </form>

      {error && <p className="error" role="alert">{error}</p>}

      {loading ? (
        <p className="status">Loading…</p>
      ) : todos.length === 0 ? (
        <p className="status">No to-dos yet. Add one above.</p>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className={todo.completed ? 'done' : ''}>
              <label>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggle(todo.id)}
                />
                <span>{todo.title}</span>
              </label>
              <button
                type="button"
                className="delete"
                onClick={() => handleDelete(todo.id)}
                aria-label={`Delete ${todo.title}`}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default App
