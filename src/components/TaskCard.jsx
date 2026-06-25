import { useTasks } from '../context/TaskContext'
import './TaskCard.css'

const STATUS_CLASS = {
  'Pending': 'badge--pending',
  'In Progress': 'badge--progress',
  'Completed': 'badge--completed',
}

export default function TaskCard({ task, onEdit }) {
  const { deleteTask } = useTasks()

  const isOverdue = task.status !== 'Completed' && task.dueDate && new Date(task.dueDate) < new Date(new Date().toDateString())

  return (
    <div className="task-card">
      <div className="task-card__top">
        <h3 className="task-card__title">{task.title}</h3>
        <span className={`badge ${STATUS_CLASS[task.status]}`}>{task.status}</span>
      </div>

      {task.description && (
        <p className="task-card__desc">{task.description}</p>
      )}

      <div className="task-card__footer">
        <span className={`task-card__due${isOverdue ? ' task-card__due--overdue' : ''}`}>
          Due: {task.dueDate || '—'}
          {isOverdue && ' (Overdue)'}
        </span>
        <div className="task-card__actions">
          <button className="btn btn--edit" onClick={() => onEdit(task)}>Edit</button>
          <button className="btn btn--delete" onClick={() => deleteTask(task.id)}>Delete</button>
        </div>
      </div>
    </div>
  )
}
