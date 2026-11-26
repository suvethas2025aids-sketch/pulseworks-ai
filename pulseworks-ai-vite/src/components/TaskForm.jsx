import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { X, AlertCircle, Plus } from 'lucide-react';

const today = new Date();
today.setHours(0, 0, 0, 0);

const taskSchema = z.object({
  title: z
    .string()
    .min(3, 'Title must be at least 3 characters')
    .max(100, 'Title must not exceed 100 characters'),
  description: z
    .string()
    .min(10, 'Description must be at least 10 characters')
    .max(500, 'Description must not exceed 500 characters'),
  priority: z.enum(['low', 'medium', 'high'], {
    errorMap: () => ({ message: 'Please select a priority' }),
  }),
  status: z.enum(['pending', 'in-progress', 'completed'], {
    errorMap: () => ({ message: 'Please select a status' }),
  }),
  dueDate: z
    .string()
    .min(1, 'Due date is required')
    .refine(
      (val) => {
        const d = new Date(val);
        d.setHours(0, 0, 0, 0);
        return !isNaN(d.getTime()) && d >= today;
      },
      { message: 'Due date must be today or in the future' }
    ),
  assignedTo: z
    .string()
    .min(2, 'Assignee name must be at least 2 characters')
    .max(50, 'Assignee name must not exceed 50 characters'),
});

function FieldError({ message }) {
  if (!message) return null;
  return (
    <span className="form-error">
      <AlertCircle size={12} />
      {message}
    </span>
  );
}

export default function TaskForm({ onSubmit, onCancel }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(taskSchema) });

  const submit = (data) => {
    onSubmit({ ...data, id: crypto.randomUUID(), createdAt: new Date().toISOString() });
    reset();
  };

  const todayStr = new Date().toISOString().split('T')[0];

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-header">
          <h2 className="modal-title" id="modal-title">Create New Task</h2>
          <button className="modal-close" onClick={onCancel} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <form className="task-form" onSubmit={handleSubmit(submit)} noValidate>
          {/* Title */}
          <div className="form-group">
            <label className="form-label" htmlFor="title">
              Task Title <span>*</span>
            </label>
            <input
              id="title"
              className={`form-input ${errors.title ? 'error' : ''}`}
              placeholder="e.g. Design authentication flow"
              {...register('title')}
            />
            <FieldError message={errors.title?.message} />
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="form-label" htmlFor="description">
              Description <span>*</span>
            </label>
            <textarea
              id="description"
              className={`form-textarea ${errors.description ? 'error' : ''}`}
              placeholder="Describe the task in detail…"
              {...register('description')}
            />
            <FieldError message={errors.description?.message} />
          </div>

          {/* Priority + Status */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="priority">
                Priority <span>*</span>
              </label>
              <select
                id="priority"
                className={`form-select ${errors.priority ? 'error' : ''}`}
                {...register('priority')}
                defaultValue=""
              >
                <option value="" disabled>Select priority</option>
                <option value="low">🟢 Low</option>
                <option value="medium">🟡 Medium</option>
                <option value="high">🔴 High</option>
              </select>
              <FieldError message={errors.priority?.message} />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="status">
                Status <span>*</span>
              </label>
              <select
                id="status"
                className={`form-select ${errors.status ? 'error' : ''}`}
                {...register('status')}
                defaultValue=""
              >
                <option value="" disabled>Select status</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
              <FieldError message={errors.status?.message} />
            </div>
          </div>

          {/* Due Date + Assignee */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="dueDate">
                Due Date <span>*</span>
              </label>
              <input
                id="dueDate"
                type="date"
                min={todayStr}
                className={`form-input ${errors.dueDate ? 'error' : ''}`}
                {...register('dueDate')}
              />
              <FieldError message={errors.dueDate?.message} />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="assignedTo">
                Assigned To <span>*</span>
              </label>
              <input
                id="assignedTo"
                className={`form-input ${errors.assignedTo ? 'error' : ''}`}
                placeholder="e.g. Jane Doe"
                {...register('assignedTo')}
              />
              <FieldError message={errors.assignedTo?.message} />
            </div>
          </div>

          {/* Actions */}
          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={isSubmitting}>
              <Plus size={16} />
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
