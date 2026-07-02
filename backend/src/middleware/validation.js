import { PRIORITIES } from '../constants.js';
import { findUserById } from '../repositories/userRepository.js';

export function validateCreateTicket(body) {
  const errors = [];

  if (!body.title || typeof body.title !== 'string' || !body.title.trim()) {
    errors.push({ field: 'title', error: 'Title is required.' });
  }

  if (!body.description || typeof body.description !== 'string' || !body.description.trim()) {
    errors.push({ field: 'description', error: 'Description is required.' });
  }

  if (!body.priority || !PRIORITIES.includes(body.priority)) {
    errors.push({ field: 'priority', error: `Priority must be one of: ${PRIORITIES.join(', ')}.` });
  }

  return errors;
}

export function validateUpdateTicket(body) {
  const errors = [];

  if (body.title !== undefined && (typeof body.title !== 'string' || !body.title.trim())) {
    errors.push({ field: 'title', error: 'Title cannot be empty.' });
  }

  if (body.description !== undefined && (typeof body.description !== 'string' || !body.description.trim())) {
    errors.push({ field: 'description', error: 'Description cannot be empty.' });
  }

  if (body.priority !== undefined && !PRIORITIES.includes(body.priority)) {
    errors.push({ field: 'priority', error: `Priority must be one of: ${PRIORITIES.join(', ')}.` });
  }

  return errors;
}

export function validateUserReference(db, userId, fieldName) {
  if (userId === null || userId === undefined) {
    return null;
  }
  const user = findUserById(db, userId);
  if (!user) {
    return { field: fieldName, error: `User with id ${userId} does not exist.` };
  }
  return null;
}

export function validateComment(body) {
  const errors = [];
  if (!body.message || typeof body.message !== 'string' || !body.message.trim()) {
    errors.push({ field: 'message', error: 'Comment message is required.' });
  }
  return errors;
}

export function sendValidationErrors(res, errors) {
  if (errors.length === 0) return false;
  res.status(400).json(errors.length === 1 ? errors[0] : { error: 'Validation failed.', details: errors });
  return true;
}
