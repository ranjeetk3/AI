import { Status } from '../types';

const CLASS_MAP: Record<Status, string> = {
  Open: 'badge-open',
  'In Progress': 'badge-in-progress',
  Resolved: 'badge-resolved',
  Closed: 'badge-closed',
  Cancelled: 'badge-cancelled',
};

export function StatusBadge({ status }: { status: Status }) {
  return <span className={`badge ${CLASS_MAP[status]}`}>{status}</span>;
}
