import { Router } from 'express';
import { getDb } from '../database.js';
import { findAllUsers } from '../repositories/userRepository.js';
import {
  findAllTickets,
  findTicketById,
  createTicket,
  updateTicket,
  updateTicketStatus,
} from '../repositories/ticketRepository.js';
import { findCommentsByTicketId, createComment } from '../repositories/commentRepository.js';
import {
  validateCreateTicket,
  validateUpdateTicket,
  validateUserReference,
  validateComment,
  sendValidationErrors,
} from '../middleware/validation.js';
import { assertValidTransition, getAllowedTransitions } from '../services/ticketStateMachine.js';
import { STATUSES } from '../constants.js';

const router = Router();

function getCreatedBy(req) {
  const header = req.headers['x-user-id'];
  const id = header ? parseInt(header, 10) : 1;
  return Number.isNaN(id) ? 1 : id;
}

router.get('/users', (req, res) => {
  const db = getDb();
  res.json(findAllUsers(db));
});

router.get('/tickets', (req, res) => {
  const db = getDb();
  const { search, status } = req.query;

  if (status && !STATUSES.includes(status)) {
    return res.status(400).json({ error: `Invalid status filter. Must be one of: ${STATUSES.join(', ')}.` });
  }

  const tickets = findAllTickets(db, {
    search: typeof search === 'string' ? search : undefined,
    status: typeof status === 'string' ? status : undefined,
  });
  res.json(tickets);
});

router.post('/tickets', (req, res) => {
  const db = getDb();
  const errors = validateCreateTicket(req.body);
  if (sendValidationErrors(res, errors)) return;

  const createdBy = req.body.createdBy ?? getCreatedBy(req);
  const userError = validateUserReference(db, createdBy, 'createdBy');
  if (userError) return res.status(400).json(userError);

  if (req.body.assignedTo != null) {
    const assignError = validateUserReference(db, req.body.assignedTo, 'assignedTo');
    if (assignError) return res.status(400).json(assignError);
  }

  const ticket = createTicket(db, {
    title: req.body.title.trim(),
    description: req.body.description.trim(),
    priority: req.body.priority,
    assignedTo: req.body.assignedTo ?? null,
    createdBy,
  });

  res.status(201).json(ticket);
});

router.get('/tickets/:id', (req, res) => {
  const db = getDb();
  const id = parseInt(req.params.id, 10);
  const ticket = findTicketById(db, id);

  if (!ticket) {
    return res.status(404).json({ error: 'Ticket not found.' });
  }

  const comments = findCommentsByTicketId(db, id);
  const allowedTransitions = getAllowedTransitions(ticket.status);

  res.json({ ...ticket, comments, allowedTransitions });
});

router.patch('/tickets/:id', (req, res) => {
  const db = getDb();
  const id = parseInt(req.params.id, 10);
  const existing = findTicketById(db, id);

  if (!existing) {
    return res.status(404).json({ error: 'Ticket not found.' });
  }

  const errors = validateUpdateTicket(req.body);
  if (sendValidationErrors(res, errors)) return;

  if (req.body.assignedTo != null) {
    const assignError = validateUserReference(db, req.body.assignedTo, 'assignedTo');
    if (assignError) return res.status(400).json(assignError);
  }

  const ticket = updateTicket(db, id, {
    title: req.body.title?.trim(),
    description: req.body.description?.trim(),
    priority: req.body.priority,
    assignedTo: req.body.assignedTo,
  });

  res.json(ticket);
});

router.patch('/tickets/:id/status', (req, res) => {
  const db = getDb();
  const id = parseInt(req.params.id, 10);
  const existing = findTicketById(db, id);

  if (!existing) {
    return res.status(404).json({ error: 'Ticket not found.' });
  }

  const { status } = req.body;
  if (!status || !STATUSES.includes(status)) {
    return res.status(400).json({
      error: `Status is required and must be one of: ${STATUSES.join(', ')}.`,
      field: 'status',
    });
  }

  try {
    assertValidTransition(existing.status, status);
  } catch (err) {
    return res.status(400).json({ error: err.message, field: 'status' });
  }

  const ticket = updateTicketStatus(db, id, status);
  res.json({ ...ticket, allowedTransitions: getAllowedTransitions(ticket.status) });
});

router.get('/tickets/:id/transitions', (req, res) => {
  const db = getDb();
  const id = parseInt(req.params.id, 10);
  const ticket = findTicketById(db, id);

  if (!ticket) {
    return res.status(404).json({ error: 'Ticket not found.' });
  }

  res.json({ currentStatus: ticket.status, allowedTransitions: getAllowedTransitions(ticket.status) });
});

router.post('/tickets/:id/comments', (req, res) => {
  const db = getDb();
  const id = parseInt(req.params.id, 10);
  const ticket = findTicketById(db, id);

  if (!ticket) {
    return res.status(404).json({ error: 'Ticket not found.' });
  }

  const errors = validateComment(req.body);
  if (sendValidationErrors(res, errors)) return;

  const createdBy = req.body.createdBy ?? getCreatedBy(req);
  const userError = validateUserReference(db, createdBy, 'createdBy');
  if (userError) return res.status(400).json(userError);

  const comment = createComment(db, {
    ticketId: id,
    message: req.body.message.trim(),
    createdBy,
  });

  res.status(201).json(comment);
});

export default router;
