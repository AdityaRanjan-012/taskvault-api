import React from 'react';

const TaskCard = ({ task, onEdit, onDelete }) => {
  return (
    <div className="task-card">
      <div className="task-card-header">
        <h3 className="task-title">{task.title}</h3>
        <span className={`badge status-${task.status}`}>{task.status.replace('-', ' ')}</span>
      </div>
      <p className="task-desc">{task.description}</p>
      <div className="task-card-footer">
        <span className={`priority ${task.priority}`}>Priority: {task.priority}</span>
        <div className="task-actions">
          {onEdit && <button onClick={() => onEdit(task)} className="btn-edit">Edit</button>}
          {onDelete && <button onClick={() => onDelete(task._id)} className="btn-delete">Delete</button>}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
