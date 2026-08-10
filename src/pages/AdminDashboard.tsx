import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import './AdminDashboard.css';

interface ChatLog {
  id: number;
  userMessage: string;
  botReply: string;
  timestamp: string;
}

export default function AdminDashboard() {
  const [logs, setLogs] = useState<ChatLog[]>([]);
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [error, setError] = useState('');

  const ADMIN_PASSWORD = 'porter@admin2024';

  function login(e: React.FormEvent) {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true);
      setError('');
    } else {
      setError('Galat password! Please try again.');
    }
  }

  useEffect(() => {
    if (authenticated) {
      const data = JSON.parse(localStorage.getItem('porter_chat_log') || '[]');
      setLogs(data.reverse());
    }
  }, [authenticated]);

  function clearLogs() {
    if (window.confirm('Kya aap sure hain? Sabhi conversations delete ho jayenge.')) {
      localStorage.removeItem('porter_chat_log');
      setLogs([]);
    }
  }

  function formatTime(iso: string) {
    return new Date(iso).toLocaleString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  }

  if (!authenticated) {
    return (
      <div className="admin-login">
        <Helmet>
          <title>Porter Admin — Login</title>
        </Helmet>
        <div className="admin-login__box">
          <div className="admin-login__logo">🚛 Porter</div>
          <h1>Admin Dashboard</h1>
          <p>Customer chat logs dekhne ke liye login karein</p>
          <form onSubmit={login}>
            <input
              type="password"
              placeholder="Admin Password daalen"
              value={password}
              onChange={e => setPassword(e.target.value)}
              id="admin-password"
              autoFocus
            />
            {error && <p className="admin-login__error">{error}</p>}
            <button type="submit">Login</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dash">
      <Helmet>
        <title>Porter Admin — Chat Logs</title>
      </Helmet>
      <div className="admin-dash__header">
        <div>
          <h1>🚛 Porter — Chat Dashboard</h1>
          <p>Total conversations: <strong>{logs.length}</strong></p>
        </div>
        <button className="admin-dash__clear" onClick={clearLogs}>
          🗑️ Clear All Logs
        </button>
      </div>

      {logs.length === 0 ? (
        <div className="admin-dash__empty">
          <span>💬</span>
          <p>Abhi tak koi customer conversation nahi aaya.</p>
        </div>
      ) : (
        <div className="admin-dash__list">
          {logs.map(log => (
            <div key={log.id} className="admin-chat-card">
              <div className="admin-chat-card__time">{formatTime(log.timestamp)}</div>
              <div className="admin-chat-card__row admin-chat-card__row--user">
                <span className="admin-chat-card__label">👤 Customer:</span>
                <p>{log.userMessage}</p>
              </div>
              <div className="admin-chat-card__row admin-chat-card__row--bot">
                <span className="admin-chat-card__label">🤖 Bot:</span>
                <p>{log.botReply}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
