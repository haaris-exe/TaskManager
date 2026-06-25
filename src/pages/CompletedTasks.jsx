import { useMemo } from 'react'
import { useTasks } from '../context/TaskContext'
import TaskCard from '../components/TaskCard'
import './Page.css'

export default function CompletedTasks() {
  const { tasks } = useTasks()

  const completed = useMemo(() =>
    [...tasks]
      .filter(t => t.status === 'Completed')
      .sort((a, b) => (a.dueDate || '').localeCompare(b.dueDate || '')),
    [tasks]
  )

  return (
    <div className="page">
      <h2 className="page__heading">Completed Tasks ({completed.length})</h2>

      {completed.length === 0 ? (
        <p className="page__empty">No completed tasks yet.</p>
      ) : (
        <div className="task-grid">
          {completed.map(task => (
            <TaskCard key={task.id} task={task} onEdit={() => {}} />
          ))}
        </div>
      )}
    </div>
  )
}
