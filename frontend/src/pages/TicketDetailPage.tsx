import { FormEvent, useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { addComment, getTicket, getUsers, updateTicket, updateTicketStatus } from '../api';
import type { Ticket, User } from '../types';
import { StatusBadge } from '../components/StatusBadge';

const PRIORITIES = ['Low', 'Medium', 'High', 'Critical'];

export function TicketDetailPage() {
  const { id } = useParams();
  const ticketId = parseInt(id || '', 10);

  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('');
  const [assignedTo, setAssignedTo] = useState<string>('');
  const [comment, setComment] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [transitioning, setTransitioning] = useState(false);

  const loadTicket = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getTicket(ticketId);
      setTicket(data);
      setTitle(data.title);
      setDescription(data.description);
      setPriority(data.priority);
      setAssignedTo(data.assignedTo ? String(data.assignedTo) : '');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load ticket');
    } finally {
      setLoading(false);
    }
  }, [ticketId]);

  useEffect(() => {
    if (Number.isNaN(ticketId)) {
      setError('Invalid ticket id');
      setLoading(false);
      return;
    }
    loadTicket();
    getUsers().then(setUsers).catch(() => {});
  }, [ticketId, loadTicket]);

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const updated = await updateTicket(ticketId, {
        title,
        description,
        priority,
        assignedTo: assignedTo ? parseInt(assignedTo, 10) : null,
      });
      setTicket((prev) => (prev ? { ...prev, ...updated } : updated));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update ticket');
    } finally {
      setSaving(false);
    }
  }

  async function handleStatusChange(status: string) {
    setTransitioning(true);
    setStatusError(null);
    try {
      const updated = await updateTicketStatus(ticketId, status);
      setTicket((prev) =>
        prev
          ? {
              ...prev,
              ...updated,
              comments: prev.comments,
            }
          : updated
      );
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : 'Invalid status transition');
    } finally {
      setTransitioning(false);
    }
  }

  async function handleAddComment(e: FormEvent) {
    e.preventDefault();
    if (!comment.trim()) return;
    setError(null);
    try {
      const newComment = await addComment(ticketId, comment.trim());
      setTicket((prev) =>
        prev ? { ...prev, comments: [...(prev.comments || []), newComment] } : prev
      );
      setComment('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add comment');
    }
  }

  if (loading) {
    return (
      <div className="container">
        <p className="loading">Loading ticket...</p>
      </div>
    );
  }

  if (!ticket) {
    return (
      <div className="container">
        <div className="error-banner">{error || 'Ticket not found'}</div>
        <Link to="/">Back to list</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <p>
        <Link to="/">← Back to tickets</Link>
      </p>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ margin: 0 }}>Ticket #{ticket.id}</h2>
          <StatusBadge status={ticket.status} />
        </div>

        {error && <div className="error-banner">{error}</div>}
        {statusError && <div className="error-banner">{statusError}</div>}

        <form onSubmit={handleSave}>
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="priority">Priority</label>
            <select id="priority" value={priority} onChange={(e) => setPriority(e.target.value)}>
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="assignee">Assignee</label>
            <select id="assignee" value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)}>
              <option value="">Unassigned</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" disabled={saving}>
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>

        <h3>Status</h3>
        <p>Current: <StatusBadge status={ticket.status} /></p>

        {ticket.allowedTransitions && ticket.allowedTransitions.length > 0 ? (
          <div className="status-actions">
            {ticket.allowedTransitions.map((next) => (
              <button
                key={next}
                type="button"
                disabled={transitioning}
                onClick={() => handleStatusChange(next)}
              >
                Move to {next}
              </button>
            ))}
          </div>
        ) : (
          <p style={{ color: '#64748b' }}>No further status transitions available.</p>
        )}

        <h3>Comments</h3>
        {(ticket.comments || []).length === 0 && <p>No comments yet.</p>}
        {(ticket.comments || []).map((c) => (
          <div key={c.id} className="comment">
            <div className="comment-meta">
              {c.authorName} · {new Date(c.createdAt).toLocaleString()}
            </div>
            <div>{c.message}</div>
          </div>
        ))}

        <form onSubmit={handleAddComment} style={{ marginTop: '1rem' }}>
          <div className="form-group">
            <label htmlFor="comment">Add comment</label>
            <textarea
              id="comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write a comment..."
            />
          </div>
          <button type="submit">Post Comment</button>
        </form>
      </div>
    </div>
  );
}
