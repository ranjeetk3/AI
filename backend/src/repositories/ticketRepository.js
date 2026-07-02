export function findAllTickets(db, { search, status } = {}) {
  let sql = `
    SELECT t.*,
      u1.name AS assigneeName,
      u2.name AS creatorName
    FROM tickets t
    LEFT JOIN users u1 ON t.assignedTo = u1.id
    JOIN users u2 ON t.createdBy = u2.id
    WHERE 1=1
  `;
  const params = [];

  if (status) {
    sql += ' AND t.status = ?';
    params.push(status);
  }

  if (search) {
    sql += ' AND (t.title LIKE ? OR t.description LIKE ?)';
    const term = `%${search}%`;
    params.push(term, term);
  }

  sql += ' ORDER BY t.updatedAt DESC';

  return db.prepare(sql).all(...params);
}

export function findTicketById(db, id) {
  return db
    .prepare(
      `
    SELECT t.*,
      u1.name AS assigneeName,
      u2.name AS creatorName
    FROM tickets t
    LEFT JOIN users u1 ON t.assignedTo = u1.id
    JOIN users u2 ON t.createdBy = u2.id
    WHERE t.id = ?
  `
    )
    .get(id);
}

export function createTicket(db, { title, description, priority, assignedTo, createdBy }) {
  const result = db
    .prepare(
      `
    INSERT INTO tickets (title, description, priority, assignedTo, createdBy, status)
    VALUES (?, ?, ?, ?, ?, 'Open')
  `
    )
    .run(title, description, priority, assignedTo ?? null, createdBy);

  return findTicketById(db, result.lastInsertRowid);
}

export function updateTicket(db, id, { title, description, priority, assignedTo }) {
  const existing = findTicketById(db, id);
  if (!existing) return null;

  db.prepare(
    `
    UPDATE tickets
    SET title = ?, description = ?, priority = ?, assignedTo = ?, updatedAt = datetime('now')
    WHERE id = ?
  `
  ).run(
    title ?? existing.title,
    description ?? existing.description,
    priority ?? existing.priority,
    assignedTo !== undefined ? assignedTo : existing.assignedTo,
    id
  );

  return findTicketById(db, id);
}

export function updateTicketStatus(db, id, status) {
  const existing = findTicketById(db, id);
  if (!existing) return null;

  db.prepare(
    `
    UPDATE tickets SET status = ?, updatedAt = datetime('now') WHERE id = ?
  `
  ).run(status, id);

  return findTicketById(db, id);
}
