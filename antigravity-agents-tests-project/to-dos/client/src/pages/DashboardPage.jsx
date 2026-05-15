import React, { useEffect, useState } from 'react';
import Layout from '../components/layout/Layout';
import { fetchApi } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CheckCircle2, Clock, AlertCircle, ListTodo } from 'lucide-react';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApi('/stats')
      .then(setStats)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Layout><div className="flex justify-center items-center h-full">Carregando...</div></Layout>;

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-2">Visão Geral</h1>
        <p className="text-text-muted">Acompanhe sua produtividade e pendências.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total de Tarefas" value={stats.total} icon={<ListTodo />} color="text-accent" bg="bg-accent-glow" />
        <StatCard title="Concluídas Hoje" value={stats.completedToday} icon={<CheckCircle2 />} color="text-low" bg="bg-low/20" />
        <StatCard title="Atrasadas" value={stats.overdue} icon={<AlertCircle />} color="text-urgent" bg="bg-urgent/20" />
        <StatCard title="Para esta Semana" value={stats.dueThisWeek} icon={<Clock />} color="text-medium" bg="bg-medium/20" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-surface border border-border rounded-xl p-6">
          <h2 className="text-lg font-bold mb-6">Produtividade da Semana (Concluídas)</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.productivityWeek}>
                <CartesianGrid strokeDasharray="3 3" stroke="#252c3d" vertical={false} />
                <XAxis dataKey="day" stroke="#6b7280" tick={{fill: '#6b7280'}} axisLine={false} tickLine={false} />
                <YAxis stroke="#6b7280" tick={{fill: '#6b7280'}} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e2433', border: 'none', borderRadius: '8px', color: '#e8eaf0' }}
                  itemStyle={{ color: '#5b8af0' }}
                />
                <Bar dataKey="completed" fill="#5b8af0" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-surface border border-border rounded-xl p-6">
          <h2 className="text-lg font-bold mb-6">Por Prioridade (Pendentes)</h2>
          <div className="space-y-4">
            <PriorityBar label="Urgente" value={stats.byPriority.urgent} total={stats.total} color="bg-urgent" />
            <PriorityBar label="Média" value={stats.byPriority.medium} total={stats.total} color="bg-medium" />
            <PriorityBar label="Baixa" value={stats.byPriority.low} total={stats.total} color="bg-low" />
          </div>
        </div>
      </div>
    </Layout>
  );
}

function StatCard({ title, value, icon, color, bg }) {
  return (
    <div className="bg-surface border border-border rounded-xl p-6 flex items-center gap-4">
      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${bg} ${color}`}>
        {icon}
      </div>
      <div>
        <p className="text-text-muted text-sm font-medium">{title}</p>
        <p className="text-2xl font-bold text-text">{value}</p>
      </div>
    </div>
  );
}

function PriorityBar({ label, value, total, color }) {
  const percentage = total > 0 ? (value / total) * 100 : 0;
  return (
    <div>
      <div className="flex justify-between text-sm mb-2">
        <span className="text-text-muted">{label}</span>
        <span className="font-bold text-text">{value}</span>
      </div>
      <div className="h-2 bg-surface-2 rounded-full overflow-hidden">
        <div className={`h-full ${color}`} style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  );
}
