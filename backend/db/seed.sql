INSERT OR IGNORE INTO users (id, name, email, role) VALUES
  (1, 'Alice Admin', 'alice@example.com', 'admin'),
  (2, 'Bob Agent', 'bob@example.com', 'agent'),
  (3, 'Carol Agent', 'carol@example.com', 'agent'),
  (4, 'Dave Agent', 'dave@example.com', 'agent');

INSERT OR IGNORE INTO tickets (id, title, description, priority, status, assignedTo, createdBy, createdAt, updatedAt) VALUES
  (1, 'Cannot login to dashboard', 'User reports 500 error when accessing the main dashboard after password reset.', 'High', 'Open', 2, 1, datetime('now', '-2 days'), datetime('now', '-2 days')),
  (2, 'Email notifications delayed', 'Support emails are arriving 30+ minutes late.', 'Medium', 'In Progress', 3, 1, datetime('now', '-1 days'), datetime('now', '-12 hours')),
  (3, 'Export CSV missing columns', 'CSV export omits the createdAt column.', 'Low', 'Resolved', 2, 2, datetime('now', '-3 days'), datetime('now', '-1 days'));

INSERT OR IGNORE INTO comments (id, ticketId, message, createdBy, createdAt) VALUES
  (1, 1, 'Reproduced on Chrome. Checking server logs.', 2, datetime('now', '-1 days')),
  (2, 2, 'Identified queue backlog. Scaling workers.', 3, datetime('now', '-10 hours')),
  (3, 3, 'Fix deployed to staging. Awaiting verification.', 2, datetime('now', '-1 days'));
