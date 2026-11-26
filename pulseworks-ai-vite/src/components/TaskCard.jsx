import { Calendar, User, Flag } from 'lucide-react';

const PRIORITY_BADGE = {
  high:   'badge badge-priority-high',
  medium: 'badge badge-priority-medium',
  low:    'badge badge-priority-low',
};

const STATUS_BADGE = {
  pending:     'badge badge-status-pending',
  'in-progress': 'badge badge-status-in-progress',
  completed:   'badge badge-status-completed',
};

const STATUS_LABEL = {
  pending:       'Pending',
  'in-progress': 'In Progress',
  completed:     'Completed',
};

function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function initials(name) {
  return name
    ? name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    : '?';
}

export default function TaskCard({ task }) {
  const { title, description, priority, status, dueDate, assignedTo } = task;

  return (
    <article className={`task-card priority-${priority}`}>
      <div className="task-card-header">
        <h3 className="task-title">{title}</h3>
      </div>

      {description && (
        <p className="task-description">{description}</p>
      )}

      <div className="task-badges">
        <span className={PRIORITY_BADGE[priority] || 'badge'}>
          <Flag size={10} />
          {priority.charAt(0).toUpperCase() + priority.slice(1)}
        </span>
        <span className={STATUS_BADGE[status] || 'badge'}>
          {STATUS_LABEL[status] || status}
        </span>
      </div>

      <div className="task-card-footer">
        <div className="task-meta">
          <Calendar size={12} />
          {formatDate(dueDate)}
        </div>
        {assignedTo && (
          <div className="task-assignee">
            <div className="assignee-avatar">{initials(assignedTo)}</div>
            {assignedTo}
          </div>
        )}
      </div>
    </article>
  );
}
