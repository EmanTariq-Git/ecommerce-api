const request = require('supertest');
const app = require('../src/app');
const { pool, initDb } = require('../src/db');

describe('POST /users', () => {
  const testUser = { name: 'Test User', email: `test_${Date.now()}@example.com` };

  beforeAll(async () => {
    await initDb();
  });

  
  afterAll(async () => {
    await pool.query('DELETE FROM users WHERE email = $1', [testUser.email]);
    await pool.end();
  });

  it('creates a user and stores it in the database', async () => {
    const response = await request(app).post('/users').send(testUser);

    expect(response.status).toBe(201);
    expect(response.body).toMatchObject(testUser);
    expect(response.body.id).toBeDefined();

    const { rows } = await pool.query('SELECT * FROM users WHERE email = $1', [testUser.email]);

    expect(rows).toHaveLength(1);
    expect(rows[0].id).toBe(response.body.id);
    expect(rows[0].name).toBe(testUser.name);
  });
});
