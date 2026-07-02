export function findAllUsers(db) {
  return db.prepare('SELECT id, name, email, role FROM users ORDER BY name').all();
}

export function findUserById(db, id) {
  return db.prepare('SELECT id, name, email, role FROM users WHERE id = ?').get(id);
}
