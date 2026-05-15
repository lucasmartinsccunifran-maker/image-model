import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, LogOut } from 'lucide-react';

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const location = useLocation();

  return (
    <div className="flex h-screen bg-bg">
      <aside className="w-64 bg-surface border-r border-border flex flex-col">
        <div className="p-6">
          <h1 className="text-xl font-bold text-accent flex items-center gap-2">
            <CheckSquare /> To-Dos
          </h1>
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          <Link 
            to="/" 
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${location.pathname === '/' ? 'bg-surface-2 text-accent' : 'text-text hover:bg-surface-2'}`}
          >
            <LayoutDashboard size={20} /> Dashboard
          </Link>
          <Link 
            to="/tasks" 
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${location.pathname === '/tasks' ? 'bg-surface-2 text-accent' : 'text-text hover:bg-surface-2'}`}
          >
            <CheckSquare size={20} /> Tarefas
          </Link>
        </nav>
        
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center font-bold">
              {user?.name?.charAt(0)}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium truncate">{user?.name}</p>
            </div>
            <button onClick={logout} className="text-text-muted hover:text-urgent" title="Sair">
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
