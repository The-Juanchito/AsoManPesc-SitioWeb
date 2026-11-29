// Importa un respaldo .sql a la base que indiquen las variables DB_* / MYSQL*.
// Uso:  npm run restaurar -- respaldo-2026-11-29.sql
import fs from 'node:fs';
import mysql from 'mysql2/promise';
import { DB_HOST, DB_NAME, DB_PASSWORD, DB_PORT, DB_USER } from './dbconfig.js';

const archivo = process.argv[2];
if (!archivo || !fs.existsSync(archivo)) { console.error('Indica el archivo: npm run restaurar -- respaldo.sql'); process.exit(1); }
const conn = await mysql.createConnection({
  host: DB_HOST, port: DB_PORT, user: DB_USER, password: DB_PASSWORD, database: DB_NAME,
  charset: 'utf8mb4', multipleStatements: true,
});
await conn.query(fs.readFileSync(archivo, 'utf8'));
console.log(`Respaldo importado en ${DB_NAME}@${DB_HOST}`);
await conn.end();
