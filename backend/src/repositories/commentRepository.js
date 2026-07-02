export function findCommentsByTicketId(db, ticketId) {
  return db
    .prepare(
      `
    SELECT c.*, u.name AS authorName
    FROM comments c
    JOIN users u ON c.createdBy = u.id
    WHERE c.ticketId = ?
    ORDER BY c.createdAt ASC
  `
    )
    .all(ticketId);
}

export function createComment(db, { ticketId, message, createdBy }) {
  const result = db
    .prepare(
      `
    INSERT INTO comments (ticketId, message, createdBy)
    VALUES (?, ?, ?)
  `
    )
    .run(ticketId, message, createdBy);

  return db
    .prepare(
      `
    SELECT c.*, u.name AS authorName
    FROM comments c
    JOIN users u ON c.createdBy = u.id
    WHERE c.id = ?
  `
    )
    .get(result.lastInsertRowid);
}
