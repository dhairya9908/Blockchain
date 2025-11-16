import { useState } from 'react'
import './TaskForm.css'

function TaskForm({ onSubmit, loading }) {
  const [content, setContent] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (content.trim()) {
      onSubmit(content.trim())
      setContent('')
    }
  }

  return (
    <div className="task-form-container">
      <h2>➕ Add New Task</h2>
      <form onSubmit={handleSubmit} className="task-form">
        <input
          type="text"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Enter task description..."
          className="task-input"
          disabled={loading}
          maxLength={200}
        />
        <button
          type="submit"
          className="submit-btn"
          disabled={loading || !content.trim()}
        >
          {loading ? '⏳ Adding...' : 'Add Task'}
        </button>
      </form>
    </div>
  )
}

export default TaskForm

