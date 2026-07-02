import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getTickets } from '../api';
import type { Ticket } from '../types';
import { StatusBadge } from '../components/StatusBadge';

const STATUSES = ['', 'Open', 'In Progress', 'Resolved', 'Closed', 'Cancelled'];

export function TicketListPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    getTickets(search || undefined, status || undefined)
      .then((data) => {
        if (!cancelled) setTickets(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load tickets');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [search, status]);

  return (
    <div className="container">
      <div className="card">
        <div className="toolbar">
          <input
            type="search"
            placeholder="Search tickets..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ flex: 1, minWidth: '200px' }}
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            style={{ width: 'auto' }}
          >
            {STATUSES.map((s) => (
              <option key={s || 'all'} value={s}>
                {s || 'All statuses'}
              </option>
            ))}
          </select>
          <Link to="/tickets/new" className="btn">
            New Ticket
          </Link>
        </div>

        {error && <div className="error-banner">{error}</div>}
        {loading && <p className="loading">Loading tickets...</p>}

        {!loading && !error && tickets.length === 0 && (
          <p>No tickets found. Create one to get started.</p>
        )}

        {!loading && tickets.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Status</th>
                <th>Priority</th>
                <th>Assignee</th>
                <th>Updated</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((ticket) => (
                <tr key={ticket.id}>
                  <td>
                    <Link to={`/tickets/${ticket.id}`}>{ticket.title}</Link>
                  </td>
                  <td>
                    <StatusBadge status={ticket.status} />
                  </td>
                  <td>{ticket.priority}</td>
                  <td>{ticket.assigneeName || 'Unassigned'}</td>
                  <td>{new Date(ticket.updatedAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
