import { useState, useMemo } from 'react'
import { useTasks } from '../context/TaskContext'
import TaskCard from '../components/TaskCard'
import TaskForm from '../components/TaskForm'
import './Page.css'

const STATUSES = ['All', 'Pending', 'In Progress', 'Completed']

export default function AllTasks() {
  const { tasks } = useTasks()
  const [filterStatus, setFilterStatus] = useState('All')
  const [sortOrder, setSortOrder] = useState('asc')
  const [showForm, setShowForm] = useState(false)
  const [editTask, setEditTask] = useState(null)

  const filtered = useMemo(() => {
    let result = filterStatus === 'All' ? tasks : tasks.filter(t => t.status === filterStatus)
    result = [...result].sort((a, b) => {
      if (!a.dueDate) return 1
      if (!b.dueDate) return -1
      return sortOrder === 'asc'
        ? a.dueDate.localeCompare(b.dueDate)
        : b.dueDate.localeCompare(a.dueDate)
    })
    return result
  }, [tasks, filterStatus, sortOrder])

  const openEdit = (task) => { setEditTask(task); setShowForm(true) }
  const closeForm = () => { setShowForm(false); setEditTask(null) }

  return (
    <div className="page">
      <div className="page__toolbar">
        <div className="filter-group">
          <label className="toolbar-label">Filter by status:</label>
          {STATUSES.map(s => (
            <button
              key={s}
              className={`filter-btn${filterStatus === s ? ' filter-btn--active' : ''}`}
              onClick={() => setFilterStatus(s)}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="filter-group">
          <label className="toolbar-label">Sort by due date:</label>
          <select
            className="sort-select"
            value={sortOrder}
            onChange={e => setSortOrder(e.target.value)}
          >
            <option value="asc">Earliest first</option>
            <option value="desc">Latest first</option>
          </select>
        </div>

        <button className="btn-add" onClick={() => setShowForm(true)}>+ Add Task</button>
      </div>

      {filtered.length === 0 ? (
        <p className="page__empty">No tasks found.</p>
      ) : (
        <div className="task-grid">
          {filtered.map(task => (
            <TaskCard key={task.id} task={task} onEdit={openEdit} />
          ))}
        </div>
      )}

      {showForm && <TaskForm editTask={editTask} onClose={closeForm} />}
    </div>
  )
}
