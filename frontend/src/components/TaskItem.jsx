import './TaskItem.css'

function TaskItem({
  task,
  isEditing,
  editContent,
  onEditContentChange,
  onEdit,
  onSave,
  onCancel,
  onToggle,
  onDelete,
  loading,
}) {
  const formatDate = (timestamp) => {
    if (!timestamp) return ''
    const date = new Date(timestamp * 1000)
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString()
  }

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      {isEditing ? (
        <div className="task-edit">
          <input
            type="text"
            value={editContent}
            onChange={(e) => onEditContentChange(e.target.value)}
            className="edit-input"
            autoFocus
            maxLength={200}
          />
          <div className="edit-actions">
            <button
              onClick={() => onSave(task.id)}
              className="save-btn"
              disabled={!editContent.trim() || loading}
            >
              ✓ Save
            </button>
            <button
              onClick={onCancel}
              className="cancel-btn"
              disabled={loading}
            >
              ✕ Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="task-content">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggle(task.id)}
              className="task-checkbox"
              disabled={loading}
            />
            <div className="task-details">
              <p className="task-text">{task.content}</p>
              <span className="task-date">
                Created: {formatDate(task.createdAt)}
              </span>
            </div>
          </div>
          <div className="task-actions">
            <button
              onClick={() => onEdit(task)}
              className="edit-btn"
              disabled={loading}
              title="Edit task"
            >
              ✏️
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="delete-btn"
              disabled={loading}
              title="Delete task"
            >
              🗑️
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default TaskItem

