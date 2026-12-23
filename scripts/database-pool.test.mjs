import assert from 'node:assert/strict';
import { test } from 'node:test';
import { databasePool } from '../src/lib/database-pool.mjs';

const url = 'postgresql://localhost/example';
test('standard connections preserve their options', () => {
  delete process.env.DATABASE_CA_BASE64;
  delete process.env.DATABASE_TLS_SERVER_NAME;
  assert.deepEqual(databasePool(url), { connectionString: url });
});
test('a private CA requires a server name and verified TLS', () => {
  process.env.DATABASE_CA_BASE64 = Buffer.from('test').toString('base64');
  assert.throws(() => databasePool(url));
  process.env.DATABASE_TLS_SERVER_NAME = 'example.test';
  assert.deepEqual(databasePool(url).ssl, {
    ca: 'test', servername: 'example.test', rejectUnauthorized: true,
  });
  assert.throws(() => databasePool(url + '?sslmode=disable'));
});
