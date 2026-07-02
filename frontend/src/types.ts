export type Priority = 'Low' | 'Medium' | 'High' | 'Critical';
export type Status = 'Open' | 'In Progress' | 'Resolved' | 'Closed' | 'Cancelled';

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface Comment {
  id: number;
  ticketId: number;
  message: string;
  createdBy: number;
  createdAt: string;
  authorName: string;
}

export interface Ticket {
  id: number;
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  assignedTo: number | null;
  createdBy: number;
  createdAt: string;
  updatedAt: string;
  assigneeName?: string | null;
  creatorName?: string;
  comments?: Comment[];
  allowedTransitions?: Status[];
}

export interface ApiError {
  error: string;
  field?: string;
  details?: Array<{ error: string; field?: string }>;
}
