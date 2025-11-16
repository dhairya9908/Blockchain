import { useState } from 'react'
import TaskItem from './TaskItem'
import './TaskList.css'

function TaskList({ tasks, loading, onUpdate, onToggle, onDelete, onRefresh }) {
  const [editingId, setEditingId] = useState(null)
  const [editContent, setEditContent] = useState('')

  const handleEdit = (task) => {
    setEditingId(task.id)
    setEditContent(task.content)
  }

  const handleSave = (taskId) => {
    if (editContent.trim()) {
      onUpdate(taskId, editContent.trim())
      setEditingId(null)
      setEditContent('')
    }
  }

  const handleCancel = () => {
    setEditingId(null)
    setEditContent('')
  }

  const completedCount = tasks.filter(t => t.completed).length
  const totalCount = tasks.length

  return (
    <div className="task-list-container">
      <div className="task-list-header">
        <h2>📝 Your Tasks</h2>
        <div className="task-stats">
          <span>{completedCount} / {totalCount} completed</span>
        </div>
        <button onClick={onRefresh} className="refresh-btn" disabled={loading}>
          🔄 Refresh
        </button>
      </div>

      {loading && tasks.length === 0 ? (
        <div className="loading-message">Loading tasks from blockchain...</div>
      ) : tasks.length === 0 ? (
        <div className="empty-message">
          <p>No tasks yet. Add your first task above! 🚀</p>
        </div>
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              isEditing={editingId === task.id}
              editContent={editContent}
              onEditContentChange={setEditContent}
              onEdit={handleEdit}
              onSave={handleSave}
              onCancel={handleCancel}
              onToggle={onToggle}
              onDelete={onDelete}
              loading={loading}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default TaskList

