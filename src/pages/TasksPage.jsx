import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useCrm } from '../context/CrmContext';

export default function TasksPage() {
  const { tasks, toggleTask, addTask } = useCrm();
  const [title, setTitle] = useState('');
  const [client, setClient] = useState('');
  const [priority, setPriority] = useState('High');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!title) return;
    addTask({ title, client: client || 'General', dueDate: 'Tomorrow, 10:00 AM', priority });
    setTitle(''); setClient('');
  };

  return (
    <div>
      <h4 className="fw-bold mb-1">Tasks & Follow-ups</h4>
      <p className="text-muted small mb-4">Stay on top of daily client calls, demos, and proposals.</p>

      <form onSubmit={handleAdd} className="card border-0 shadow-sm p-3 mb-4 rounded-3">
        <div className="row g-2">
          <div className="col-12 col-md-5"><input className="form-control form-control-sm" placeholder="Task description (e.g. Call with Swiggy)" value={title} onChange={(e) => setTitle(e.target.value)} required /></div>
          <div className="col-12 col-md-3"><input className="form-control form-control-sm" placeholder="Client / Company" value={client} onChange={(e) => setClient(e.target.value)} /></div>
          <div className="col-6 col-md-2">
            <select className="form-select form-select-sm" value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
            </select>
          </div>
          <div className="col-6 col-md-2">
            <button className="btn btn-primary btn-sm w-100 d-flex align-items-center justify-content-center gap-1">
              <Plus size={15} /> Add Task
            </button>
          </div>
        </div>
      </form>

      <div className="card border-0 shadow-sm rounded-3">
        <ul className="list-group list-group-flush">
          {tasks.map((task) => (
            <li key={task.id} className="list-group-item d-flex justify-content-between align-items-center py-3">
              <div className="form-check">
                <input className="form-check-input" type="checkbox" checked={task.completed} onChange={() => toggleTask(task.id)} id={task.id} />
                <label className={`form-check-label ms-2 ${task.completed ? 'text-decoration-line-through text-muted' : 'fw-semibold'}`} htmlFor={task.id}>
                  {task.title} <span className="text-muted fw-normal small">({task.client})</span>
                </label>
                <div className="text-muted small ms-4">{task.dueDate}</div>
              </div>
              <span className={`badge ${task.priority === 'High' ? 'bg-danger-subtle text-danger' : 'bg-warning-subtle text-warning'}`}>
                {task.priority}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
