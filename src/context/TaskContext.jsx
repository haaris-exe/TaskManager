import { createContext, useContext, useState, useEffect } from 'react'

const TaskContext = createContext()

const STORAGE_KEY = 'taskmanager_tasks'

const SEED_TASKS = [
  {
    id: 1,
    title: 'Create a react Task Dashboard',
    description: 'date wise task dashboard',
    status: 'Completed',
    dueDate: '2025-06-20',
  },
  {
    id: 2,
    title: 'Set up project',
    description: 'Initialize repo and install dependencies',
    status: 'In Progress',
    dueDate: '2025-06-25',
  },
  {
    id: 3,
    title: 'Add some tasks',
    description: 'testing my dashboard',
    status: 'Pending',
    dueDate: '2025-07-01',
  },
]

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : SEED_TASKS
    } catch {
      return SEED_TASKS
    }
  })
  const [nextId, setNextId] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      const parsed = stored ? JSON.parse(stored) : SEED_TASKS
      return parsed.length ? Math.max(...parsed.map(t => t.id)) + 1 : 1
    } catch {
      return SEED_TASKS.length + 1
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const addTask = (task) => {
    setTasks(prev => [...prev, { ...task, id: nextId }])
    setNextId(n => n + 1)
  }

  const updateTask = (id, updates) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t))
  }

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  const summary = {
    total: tasks.length,
    pending: tasks.filter(t => t.status === 'Pending').length,
    inProgress: tasks.filter(t => t.status === 'In Progress').length,
    completed: tasks.filter(t => t.status === 'Completed').length,
  }

  return (
    <TaskContext.Provider value={{ tasks, addTask, updateTask, deleteTask, summary }}>
      {children}
    </TaskContext.Provider>
  )
}

export function useTasks() {
  return useContext(TaskContext)
}
