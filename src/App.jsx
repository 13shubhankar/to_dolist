import { useEffect, useState } from 'react'
import './App.css'
import { TodoProvider } from './Contexts/TodoContext'
import TodoForm from './Components/TodoForm'
import TodoItem from './Components/TodoItem'

function App() {
  const [Todos, setTodos] = useState([])

  const addTodo = (Todo) => {
    setTodos((prev) => [{ id: Date.now(), ...Todo }, ...prev])
  }

  const updateTodo = (id, Todo) => {
    setTodos((prev) =>
      prev.map((prevTodo) => (prevTodo.id === id ? Todo : prevTodo))
    )
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((Todo) => Todo.id !== id))
  }

  const toggleComplete = (id) => {
    setTodos((prev) =>
      prev.map((prevTodo) =>
        prevTodo.id === id
          ? { ...prevTodo, completed: !prevTodo.completed }
          : prevTodo
      )
    )
  }

  useEffect(() => {
    const Todos = JSON.parse(localStorage.getItem('Todos'))
    if (Todos && Todos.length > 0) {
      setTodos(Todos)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('Todos', JSON.stringify(Todos))
  }, [Todos])

  return (
    <TodoProvider
      value={{ Todos, addTodo, updateTodo, deleteTodo, toggleComplete }}
    >
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-gray-900 to-black flex items-center justify-center p-6">
        <div className="w-full max-w-2xl bg-white/5 backdrop-blur-lg border border-purple-500/30 rounded-3xl shadow-[0_0_30px_rgba(139,92,246,0.4)] p-8">
          <h1 className="text-5xl font-extrabold text-center mb-10 tracking-wider bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent drop-shadow-lg">
            ✨ My Todo Board
          </h1>

          {/* Add Todo Form */}
          <div className="mb-8">
            <TodoForm />
          </div>

          {/* Todo List */}
          <div className="flex flex-col gap-y-4">
            {Todos.length > 0 ? (
              Todos.map((Todo) => (
                <div
                  key={Todo.id}
                  className="w-full bg-gray-800/50 border border-gray-700 hover:border-purple-400/60 rounded-xl p-4 transition-all duration-300 transform hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(168,85,247,0.5)]"
                >
                  <TodoItem Todo={Todo} />
                </div>
              ))
            ) : (
              <p className="text-center text-gray-400 italic tracking-wide">
                No tasks yet. Add your first one 🚀
              </p>
            )}
          </div>
        </div>
      </div>
    </TodoProvider>
  )
}

export default App
