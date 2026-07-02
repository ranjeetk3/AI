import { STATUSES } from '../constants.js';

const TRANSITIONS = {
  Open: ['In Progress', 'Cancelled'],
  'In Progress': ['Resolved', 'Cancelled'],
  Resolved: ['Closed'],
  Closed: [],
  Cancelled: [],
};

export function canTransition(fromStatus, toStatus) {
  if (!STATUSES.includes(fromStatus)) {
    return false;
  }
  if (!STATUSES.includes(toStatus)) {
    return false;
  }
  return TRANSITIONS[fromStatus].includes(toStatus);
}

export function getAllowedTransitions(fromStatus) {
  return TRANSITIONS[fromStatus] ?? [];
}

export function assertValidTransition(fromStatus, toStatus) {
  if (!canTransition(fromStatus, toStatus)) {
    const allowed = getAllowedTransitions(fromStatus);
    const allowedMsg = allowed.length > 0 ? allowed.join(', ') : 'none (terminal state)';
    throw new Error(
      `Invalid status transition from "${fromStatus}" to "${toStatus}". Allowed: ${allowedMsg}.`
    );
  }
}
