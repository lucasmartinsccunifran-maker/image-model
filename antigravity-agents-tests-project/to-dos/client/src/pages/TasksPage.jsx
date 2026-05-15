import React, { useEffect, useState } from 'react';
import Layout from '../components/layout/Layout';
import { fetchApi } from '../services/api';
import { Plus, Check, Square, Calendar, Tag as TagIcon, Trash2, X, ChevronDown, ChevronUp, CheckSquare } from 'lucide-react';

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const loadTasks = () => {
    setLoading(true);
    fetchApi('/tasks')
      .then(setTasks)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    
    await fetchApi('/tasks', {
      method: 'POST',
      body: JSON.stringify({ title: newTaskTitle })
    });
    setNewTaskTitle('');
    loadTasks();
  };

  if (loading) return <Layout><div className="flex justify-center items-center h-full">Carregando...</div></Layout>;

  return (
    <Layout>
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold mb-2">Minhas Tarefas</h1>
          <p className="text-text-muted">Gerencie suas atividades do dia a dia.</p>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-xl p-4 mb-6">
        <form onSubmit={handleCreateTask} className="flex gap-4">
          <input 
            type="text" 
            value={newTaskTitle}
            onChange={e => setNewTaskTitle(e.target.value)}
            placeholder="O que você precisa fazer?"
            className="flex-1 bg-surface-2 border border-border rounded-lg px-4 py-2 text-text focus:outline-none focus:border-accent"
          />
          <button type="submit" className="bg-accent hover:bg-accent/90 text-white px-4 py-2 rounded-lg flex items-center gap-2">
            <Plus size={20} /> Nova Tarefa
          </button>
        </form>
      </div>

      <div className="space-y-4">
        {tasks.map(task => (
          <TaskCard key={task.id} task={task} onUpdate={loadTasks} />
        ))}
        {tasks.length === 0 && (
          <div className="text-center text-text-muted py-12">
            Nenhuma tarefa encontrada. Que tal criar uma?
          </div>
        )}
      </div>
    </Layout>
  );
}

function TaskCard({ task, onUpdate }) {
  const [expanded, setExpanded] = useState(false);
  const [newSubtask, setNewSubtask] = useState('');

  const toggleStatus = async () => {
    const newStatus = task.status === 'done' ? 'pending' : 'done';
    await fetchApi(`/tasks/${task.id}`, {
      method: 'PUT',
      body: JSON.stringify({ status: newStatus })
    });
    onUpdate();
  };

  const deleteItem = async () => {
    if (confirm('Deletar tarefa?')) {
      await fetchApi(`/tasks/${task.id}`, { method: 'DELETE' });
      onUpdate();
    }
  };

  const addSubtask = async (e) => {
    e.preventDefault();
    if (!newSubtask.trim()) return;
    await fetchApi(`/tasks/${task.id}/subtasks`, {
      method: 'POST',
      body: JSON.stringify({ title: newSubtask })
    });
    setNewSubtask('');
    onUpdate();
  };

  const toggleSubtask = async (subtask) => {
    await fetchApi(`/tasks/${task.id}/subtasks/${subtask.id}`, {
      method: 'PUT',
      body: JSON.stringify({ is_done: !subtask.is_done })
    });
    onUpdate();
  };
  
  const deleteSubtask = async (subtaskId) => {
    await fetchApi(`/tasks/${task.id}/subtasks/${subtaskId}`, { method: 'DELETE' });
    onUpdate();
  }

  const priorityColors = {
    urgent: 'bg-urgent/20 text-urgent',
    medium: 'bg-medium/20 text-medium',
    low: 'bg-low/20 text-low',
  };

  const completedSubtasks = task.subtasks.filter(st => st.is_done).length;
  const progress = task.subtasks.length > 0 ? (completedSubtasks / task.subtasks.length) * 100 : 0;

  return (
    <div className={`bg-surface border border-border rounded-xl overflow-hidden transition-all ${task.status === 'done' ? 'opacity-60' : ''}`}>
      <div className="p-4 flex items-center gap-4">
        <button onClick={toggleStatus} className={`text-${task.status === 'done' ? 'accent' : 'text-muted'} hover:text-accent`}>
          {task.status === 'done' ? <CheckSquare size={24} className="text-accent" /> : <Square size={24} />}
        </button>
        
        <div className="flex-1 cursor-pointer" onClick={() => setExpanded(!expanded)}>
          <h3 className={`font-medium ${task.status === 'done' ? 'line-through text-text-muted' : 'text-text'}`}>
            {task.title}
          </h3>
          <div className="flex items-center gap-4 mt-1 text-xs text-text-muted">
            <span className={`px-2 py-0.5 rounded ${priorityColors[task.priority]}`}>
              {task.priority === 'urgent' ? 'Urgente' : task.priority === 'medium' ? 'Média' : 'Baixa'}
            </span>
            {task.due_date && (
              <span className="flex items-center gap-1"><Calendar size={14} /> {new Date(task.due_date).toLocaleDateString()}</span>
            )}
            {task.subtasks.length > 0 && (
              <span className="flex items-center gap-1">
                {completedSubtasks}/{task.subtasks.length} sub-tarefas
              </span>
            )}
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button onClick={() => setExpanded(!expanded)} className="text-text-muted hover:text-text p-2">
            {expanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
          <button onClick={deleteItem} className="text-text-muted hover:text-urgent p-2">
            <Trash2 size={20} />
          </button>
        </div>
      </div>

      {task.subtasks.length > 0 && (
        <div className="h-1 bg-surface-2">
          <div className="h-full bg-accent transition-all duration-300" style={{ width: `${progress}%` }}></div>
        </div>
      )}

      {expanded && (
        <div className="p-4 bg-surface-2 border-t border-border">
          <div className="space-y-2 mb-4">
            {task.subtasks.map(st => (
              <div key={st.id} className="flex items-center gap-3">
                <button onClick={() => toggleSubtask(st)}>
                  {st.is_done ? <Check className="text-accent" size={18} /> : <Square className="text-text-muted" size={18} />}
                </button>
                <span className={`flex-1 text-sm ${st.is_done ? 'line-through text-text-muted' : ''}`}>{st.title}</span>
                <button onClick={() => deleteSubtask(st.id)} className="text-text-muted hover:text-urgent"><X size={16}/></button>
              </div>
            ))}
          </div>

          <form onSubmit={addSubtask} className="flex gap-2">
            <input 
              type="text" 
              value={newSubtask}
              onChange={e => setNewSubtask(e.target.value)}
              placeholder="Adicionar sub-tarefa..."
              className="flex-1 bg-surface border border-border rounded px-3 py-1.5 text-sm focus:border-accent outline-none text-text"
            />
            <button type="submit" className="bg-surface border border-border hover:bg-border px-3 py-1.5 rounded text-sm text-text">
              Add
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
