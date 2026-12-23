// Share the same trust configuration between the production build and runtime.
export function databasePool(connectionString) {
  const encoded = process.env.DATABASE_CA_BASE64;
  const servername = process.env.DATABASE_TLS_SERVER_NAME;
  if (!encoded && !servername) return { connectionString };
  if (!encoded || !servername || [...new URL(connectionString).searchParams.keys()].some(
    key => key.toLowerCase().startsWith('ssl'),
  )) {
    throw new Error('Supply both database TLS settings and omit SSL URL options.');
  }
  return {
    connectionString,
    connectionTimeoutMillis: 10000,
    max: 3,
    ssl: { ca: Buffer.from(encoded, 'base64').toString('utf8'), servername, rejectUnauthorized: true },
  };
}
