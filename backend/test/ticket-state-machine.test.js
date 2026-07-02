import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import request, { startTestServer, stopTestServer } from './helpers/request.js';
import { initTestDb, resetDbForTests } from '../src/database.js';

describe('Ticket status state machine (integration)', () => {
  let agent;

  before(async () => {
    initTestDb();
    await startTestServer();
    agent = request();
  });

  after(async () => {
    await stopTestServer();
    resetDbForTests();
  });

  async function createTicket(overrides = {}) {
    const res = await agent
      .post('/api/tickets')
      .send({
        title: 'Test ticket',
        description: 'Test description',
        priority: 'Medium',
        createdBy: 1,
        ...overrides,
      });
    assert.equal(res.status, 201);
    return res.body;
  }

  async function transition(ticketId, status) {
    return agent.patch(`/api/tickets/${ticketId}/status`).send({ status });
  }

  it('allows Open -> In Progress', async () => {
    const ticket = await createTicket();
    assert.equal(ticket.status, 'Open');

    const res = await transition(ticket.id, 'In Progress');
    assert.equal(res.status, 200);
    assert.equal(res.body.status, 'In Progress');
  });

  it('allows In Progress -> Resolved', async () => {
    const ticket = await createTicket();
    await transition(ticket.id, 'In Progress');

    const res = await transition(ticket.id, 'Resolved');
    assert.equal(res.status, 200);
    assert.equal(res.body.status, 'Resolved');
  });

  it('allows Resolved -> Closed', async () => {
    const ticket = await createTicket();
    await transition(ticket.id, 'In Progress');
    await transition(ticket.id, 'Resolved');

    const res = await transition(ticket.id, 'Closed');
    assert.equal(res.status, 200);
    assert.equal(res.body.status, 'Closed');
  });

  it('allows Open -> Cancelled', async () => {
    const ticket = await createTicket();

    const res = await transition(ticket.id, 'Cancelled');
    assert.equal(res.status, 200);
    assert.equal(res.body.status, 'Cancelled');
  });

  it('allows In Progress -> Cancelled', async () => {
    const ticket = await createTicket();
    await transition(ticket.id, 'In Progress');

    const res = await transition(ticket.id, 'Cancelled');
    assert.equal(res.status, 200);
    assert.equal(res.body.status, 'Cancelled');
  });

  it('rejects Open -> Closed', async () => {
    const ticket = await createTicket();

    const res = await transition(ticket.id, 'Closed');
    assert.equal(res.status, 400);
    assert.match(res.body.error, /Invalid status transition/);
  });

  it('rejects Resolved -> Open', async () => {
    const ticket = await createTicket();
    await transition(ticket.id, 'In Progress');
    await transition(ticket.id, 'Resolved');

    const res = await transition(ticket.id, 'Open');
    assert.equal(res.status, 400);
    assert.match(res.body.error, /Invalid status transition/);
  });

  it('rejects transitions from Closed', async () => {
    const ticket = await createTicket();
    await transition(ticket.id, 'In Progress');
    await transition(ticket.id, 'Resolved');
    await transition(ticket.id, 'Closed');

    const res = await transition(ticket.id, 'Open');
    assert.equal(res.status, 400);
    assert.match(res.body.error, /terminal state/);
  });

  it('rejects transitions from Cancelled', async () => {
    const ticket = await createTicket();
    await transition(ticket.id, 'Cancelled');

    const res = await transition(ticket.id, 'In Progress');
    assert.equal(res.status, 400);
    assert.match(res.body.error, /terminal state/);
  });

  it('rejects create ticket without title', async () => {
    const res = await agent.post('/api/tickets').send({
      description: 'No title',
      priority: 'Low',
      createdBy: 1,
    });
    assert.equal(res.status, 400);
    assert.equal(res.body.field, 'title');
  });
});
