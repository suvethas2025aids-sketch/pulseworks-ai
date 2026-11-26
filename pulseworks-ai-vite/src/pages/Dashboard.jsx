import { useState } from 'react';
import { Plus, ListTodo, CheckCircle2, Clock, Loader2 } from 'lucide-react';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';

const INITIAL_TASKS = [
  {
    id: '1',
    title: 'Set up CI/CD pipeline',
    description: 'Configure GitHub Actions for automated testing and deployment to staging and production environments.',
    priority: 'high',
    status: 'in-progress',
    dueDate: '2025-08-10',
    assignedTo: 'Alice Chen',
    createdAt: '2025-07-01T10:00:00Z',
  },
  {
    id: '2',
    title: 'Design RAG document ingestion',
    description: 'Implement chunking and embedding pipeline for uploaded PDF and DOCX documents using OpenAI embeddings.',
    priority: 'medium',
    status: 'pending',
    dueDate: '2025-08-15',
    assignedTo: 'Bob Martinez',
    createdAt: '2025-07-02T09:00:00Z',
  },
  {
    id: '3',
    title: 'Role-based access control',
    description: 'Define admin, editor, and viewer roles with middleware enforcement across all API routes.',
    priority: 'high',
    status: 'pending',
    dueDate: '2025-08-12',
    assignedTo: 'Carol Smith',
    createdAt: '2025-07-03T08:00:00Z',
  },
  {
    id: '4',
    title: 'S3 attachment upload flow',
    description: 'Presigned URL generation and client-side upload with progress tracking and file type validation.',
    priority: 'low',
    status: 'completed',
    dueDate: '2025-07-20',
    assignedTo: 'Dave Wilson',
    createdAt: '2025-07-01T11:00:00Z',
  },
  {
    id: '5',
    title: 'Real-time collaboration via WebSockets',
    description: 'Implement live cursor tracking and task update broadcasting using Socket.io.',
    priority: 'medium',
    status: 'in-progress',
    dueDate: '2025-08-20',
    assignedTo: 'Eve Johnson',
    createdAt: '2025-07-04T07:00:00Z',
  },
  {
    id: '6',
    title: 'Dashboard analytics charts',
    description: 'Build interactive charts for task completion trends, team velocity and project burndown.',
    priority: 'low',
    status: 'pending',
    dueDate: '2025-08-25',
    assignedTo: 'Frank Lee',
    createdAt: '2025-07-05T06:00:00Z',
  },
];

const STATS = (tasks) => [
  {
    key: 'total',
    label: 'Total Tasks',
    value: tasks.length,
    icon: ListTodo,
    iconClass: 'total',
    trend: `${tasks.length} tasks tracked`,
  },
  {
    key: 'completed',
    label: 'Completed',
    value: tasks.filter(t => t.status === 'completed').length,
    icon: CheckCircle2,
    iconClass: 'completed',
    trend: `${Math.round((tasks.filter(t => t.status === 'completed').length / (tasks.length || 1)) * 100)}% completion rate`,
  },
  {
    key: 'pending',
    label: 'Pending',
    value: tasks.filter(t => t.status === 'pending').length,
    icon: Clock,
    iconClass: 'pending',
    trend: 'Awaiting action',
  },
  {
    key: 'inprogress',
    label: 'In Progress',
    value: tasks.filter(t => t.status === 'in-progress').length,
    icon: Loader2,
    iconClass: 'inprogress',
    trend: 'Actively worked on',
  },
];

export default function Dashboard() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [showForm, setShowForm] = useState(false);

  const handleCreate = (task) => {
    setTasks(prev => [task, ...prev]);
    setShowForm(false);
  };

  const stats = STATS(tasks);
  const appName = import.meta.env.VITE_APP_NAME || 'PulseWorks AI';

  return (
    <main className="main-content">
      {/* Welcome */}
      <section className="welcome-section">
        <div className="welcome-text">
          <h1>Welcome back, Jane 👋</h1>
          <p>Here's what's happening in your {appName} workspace today.</p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          <Plus size={16} />
          New Task
        </button>
      </section>

      {/* Stats */}
      <section>
        <div className="stats-grid">
          {stats.map(({ key, label, value, icon: Icon, iconClass, trend }) => (
            <div className="stat-card" key={key}>
              <div className={`stat-icon ${iconClass}`}>
                <Icon size={22} />
              </div>
              <div className="stat-info">
                <div className="stat-value">{value}</div>
                <div className="stat-label">{label}</div>
                <div className="stat-trend">{trend}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Tasks */}
      <section>
        <div className="section-header">
          <div>
            <h2 className="section-title">Recent Tasks</h2>
            <p className="section-subtitle">{tasks.length} task{tasks.length !== 1 ? 's' : ''} in your workspace</p>
          </div>
          <button className="btn-secondary" onClick={() => setShowForm(true)}>
            <Plus size={15} />
            Add Task
          </button>
        </div>

        <div className="tasks-grid">
          {tasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📋</div>
              <h3>No tasks yet</h3>
              <p>Create your first task to get started.</p>
              <button className="btn-primary" style={{ marginTop: 8 }} onClick={() => setShowForm(true)}>
                <Plus size={15} /> Create Task
              </button>
            </div>
          ) : (
            tasks.map(task => <TaskCard key={task.id} task={task} />)
          )}
        </div>
      </section>

      {/* Task Form Modal */}
      {showForm && (
        <TaskForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} />
      )}
    </main>
  );
}
