// Respaldo de la base de datos a un archivo .sql (no necesita mysqldump).
// Uso:  npm run backup            -> crea respaldo-AAAA-MM-DD.sql
//       npm run backup -- mi.sql  -> con el nombre que quieras
import fs from 'node:fs';
import { pool } from './db.js';
import { DB_NAME } from './dbconfig.js';

const destino = process.argv[2] || `respaldo-${new Date().toISOString().slice(0, 10)}.sql`;
const out = [`-- Respaldo AsoManPesc (${DB_NAME}) ${new Date().toISOString()}`, 'SET FOREIGN_KEY_CHECKS=0;', 'SET NAMES utf8mb4;', ''];

const [tablas] = await pool.query('SHOW TABLES');
for (const fila of tablas) {
  const t = Object.values(fila)[0];
  const [[c]] = await pool.query(`SHOW CREATE TABLE \`${t}\``);
  out.push(`DROP TABLE IF EXISTS \`${t}\`;`, `${c['Create Table']};`);
  const [filas] = await pool.query(`SELECT * FROM \`${t}\``);
  for (const f of filas) {
    const cols = Object.keys(f).map(k => `\`${k}\``).join(',');
    const vals = Object.values(f).map(v => pool.escape(v)).join(',');
    out.push(`INSERT INTO \`${t}\` (${cols}) VALUES (${vals});`);
  }
  out.push('');
  console.log(`  ${t}: ${filas.length} filas`);
}
out.push('SET FOREIGN_KEY_CHECKS=1;');
fs.writeFileSync(destino, out.join('\n'));
console.log(`Listo: ${destino}`);
await pool.end();
