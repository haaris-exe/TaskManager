import { Routes, Route, NavLink } from 'react-router-dom'
import AllTasks from './pages/AllTasks'
import CompletedTasks from './pages/CompletedTasks'
import { useTasks } from './context/TaskContext'
import './App.css'

export default function App() {
  const { summary } = useTasks();

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__brand">
          <h1>Task Management Dashboard</h1>
        </div>

        <div className="summary-bar">
          <div className="summary-card">
            <span className="summary-card__num">{summary.total}</span>
            <span className="summary-card__label">Total</span>
          </div>
          <div className="summary-card summary-card--pending">
            <span className="summary-card__num">{summary.pending}</span>
            <span className="summary-card__label">Pending</span>
          </div>
          <div className="summary-card summary-card--progress">
            <span className="summary-card__num">{summary.inProgress}</span>
            <span className="summary-card__label">In Progress</span>
          </div>
          <div className="summary-card summary-card--completed">
            <span className="summary-card__num">{summary.completed}</span>
            <span className="summary-card__label">Completed</span>
          </div>
        </div>

        <nav className="app-nav">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'app-nav__link app-nav__link--active' : 'app-nav__link'}>
            All Tasks
          </NavLink>
          <NavLink to="/completed" className={({ isActive }) => isActive ? 'app-nav__link app-nav__link--active' : 'app-nav__link'}>
            Completed Tasks
          </NavLink>
        </nav>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<AllTasks />} />
          <Route path="/completed" element={<CompletedTasks />} />
        </Routes>
      </main>
    </div>
  )
}
