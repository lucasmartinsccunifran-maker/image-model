import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('teste@teste.com');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg p-4">
      <div className="bg-surface border border-border rounded-xl p-8 w-full max-w-md shadow-2xl">
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 bg-accent-glow rounded-full flex items-center justify-center">
            <LogIn className="w-8 h-8 text-accent" />
          </div>
        </div>
        
        <h1 className="text-2xl font-bold text-center mb-2">Bem-vindo ao To-Dos</h1>
        <p className="text-text-muted text-center mb-8">Faça login para organizar sua vida</p>

        {error && <div className="bg-urgent/20 text-urgent p-3 rounded-lg mb-6 text-sm text-center">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-muted mb-1">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text focus:outline-none focus:border-accent transition-colors"
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-muted mb-1">Senha</label>
            <input 
              type="password" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-surface-2 border border-border rounded-lg px-4 py-2 text-text focus:outline-none focus:border-accent transition-colors"
              required 
            />
          </div>
          
          <button 
            type="submit"
            className="w-full bg-accent hover:bg-accent/90 text-white font-medium py-2.5 rounded-lg transition-colors mt-4"
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}
