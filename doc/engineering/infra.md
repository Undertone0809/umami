# Production database

The Vercel production project uses PostgreSQL over a dedicated transaction pool. Keep the runtime URL and the application secret in the production environment. The platform operator owns backups and the private recovery runbook.

Set DATABASE_CA_BASE64 to the base64-encoded PEM trust certificate and DATABASE_TLS_SERVER_NAME to its expected server identity. Omit SSL parameters in DATABASE_URL when using these settings. Test the certificate and a rejected hostname with the exact runtime driver. Build and runtime share the same TLS settings.

Set SKIP_DB_MIGRATION=1 for the limited runtime identity. Keep the build connection check enabled. Before upgrading, compare the migration checksums, take a verified recovery copy, and apply new migrations privately as the database owner. Stage the candidate without assigning domains. Verify the API and database, then promote and confirm a new collector event. Reconcile writes on both sides before reversing a database cutover.
