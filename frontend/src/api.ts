import type { ApiError, Comment, Ticket, User } from './types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'X-User-Id': '1',
      ...(options.headers || {}),
    },
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const err = data as ApiError;
    throw new Error(err.error || `Request failed (${res.status})`);
  }

  return data as T;
}

export function getUsers(): Promise<User[]> {
  return request<User[]>('/api/users');
}

export function getTickets(search?: string, status?: string): Promise<Ticket[]> {
  const params = new URLSearchParams();
  if (search) params.set('search', search);
  if (status) params.set('status', status);
  const qs = params.toString();
  return request<Ticket[]>(`/api/tickets${qs ? `?${qs}` : ''}`);
}

export function getTicket(id: number): Promise<Ticket> {
  return request<Ticket>(`/api/tickets/${id}`);
}

export function createTicket(body: {
  title: string;
  description: string;
  priority: string;
  assignedTo?: number | null;
}): Promise<Ticket> {
  return request<Ticket>('/api/tickets', {
    method: 'POST',
    body: JSON.stringify({ ...body, createdBy: 1 }),
  });
}

export function updateTicket(
  id: number,
  body: Partial<{ title: string; description: string; priority: string; assignedTo: number | null }>
): Promise<Ticket> {
  return request<Ticket>(`/api/tickets/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(body),
  });
}

export function updateTicketStatus(id: number, status: string): Promise<Ticket> {
  return request<Ticket>(`/api/tickets/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}

export function addComment(id: number, message: string): Promise<Comment> {
  return request<Comment>(`/api/tickets/${id}/comments`, {
    method: 'POST',
    body: JSON.stringify({ message, createdBy: 1 }),
  });
}
