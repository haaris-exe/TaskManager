import { useState, useEffect } from 'react'
import { useTasks } from '../context/TaskContext'
import './TaskForm.css'

const STATUSES = ['Pending', 'In Progress', 'Completed']

const EMPTY = { title: '', description: '', status: 'Pending', dueDate: '' }

export default function TaskForm({ editTask, onClose }) {
  const { addTask, updateTask } = useTasks()
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (editTask) setForm(editTask)
  }, [editTask])

  const set = (field, value) => {
    setForm(f => ({ ...f, [field]: value }))
    if (errors[field]) setErrors(e => ({ ...e, [field]: '' }))
  }

  const validate = () => {
    const errs = {}
    if (!form.title.trim()) errs.title = 'Title is required.'
    if (!form.dueDate) errs.dueDate = 'Due date is required.'
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    if (editTask) {
      updateTask(editTask.id, form)
    } else {
      addTask(form)
    }
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal__header">
          <h2>{editTask ? 'Edit Task' : 'Add New Task'}</h2>
          <button className="modal__close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="task-form" noValidate>
          <div className="field">
            <label className="field__label">Title *</label>
            <input
              className={`field__input${errors.title ? ' field__input--error' : ''}`}
              value={form.title}
              onChange={e => set('title', e.target.value)}
              placeholder="Task title"
              autoFocus
            />
            {errors.title && <span className="field__error">{errors.title}</span>}
          </div>

          <div className="field">
            <label className="field__label">Description</label>
            <textarea
              className="field__input"
              value={form.description}
              onChange={e => set('description', e.target.value)}
              placeholder="Optional description"
              rows={3}
            />
          </div>

          <div className="field-row">
            <div className="field">
              <label className="field__label">Status</label>
              <select className="field__input" value={form.status} onChange={e => set('status', e.target.value)}>
                {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div className="field">
              <label className="field__label">Due Date *</label>
              <input
                type="date"
                className={`field__input${errors.dueDate ? ' field__input--error' : ''}`}
                value={form.dueDate}
                onChange={e => set('dueDate', e.target.value)}
              />
              {errors.dueDate && <span className="field__error">{errors.dueDate}</span>}
            </div>
          </div>

          <div className="task-form__actions">
            <button type="button" className="btn btn--secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn--primary">{editTask ? 'Save Changes' : 'Add Task'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
