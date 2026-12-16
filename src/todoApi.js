// Data layer for to-dos.
//
// Every function returns a Promise, so the UI doesn't care where the data
// lives. For now the tasks are stored in browser localStorage. When the
// backend exists, replace the bodies of these functions with fetch() calls
// to the API; the rest of the app stays the same.

const STORAGE_KEY = 'todos'

function readAll() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeAll(todos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
}

export async function listTodos() {
  return readAll()
}

export async function addTodo(title) {
  const todo = {
    id: crypto.randomUUID(),
    title,
    completed: false,
    createdAt: new Date().toISOString(),
  }
  writeAll([...readAll(), todo])
  return todo
}

export async function toggleTodo(id) {
  const todos = readAll()
  const index = todos.findIndex((t) => t.id === id)
  if (index === -1) throw new Error(`Todo ${id} not found`)
  const updated = { ...todos[index], completed: !todos[index].completed }
  todos[index] = updated
  writeAll(todos)
  return updated
}

export async function deleteTodo(id) {
  writeAll(readAll().filter((t) => t.id !== id))
}
