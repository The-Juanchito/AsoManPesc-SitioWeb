# Respaldo y migración de la base de datos

## 1. Hacer el respaldo (desde tu computador)
1. En `server/` crea un `.env` con los datos de la base ACTUAL (en Railway: servicio MySQL → Variables → `MYSQLHOST`, `MYSQLPORT`, `MYSQLUSER`, `MYSQLPASSWORD`, `MYSQLDATABASE`; usa el host/puerto **públicos**).
2. `cd server && npm install && npm run backup`
3. Se crea `respaldo-AAAA-MM-DD.sql`. **Guárdalo en un lugar seguro y no lo subas a GitHub** (trae usuarios y contraseñas cifradas).

## 2. Importarlo en la base nueva (Hostinger, GoDaddy, TiDB, etc.)
1. Crea la base en la plataforma nueva y anota host, puerto, usuario, contraseña y nombre.
2. Cambia el `.env` de `server/` por esos datos.
3. `npm run restaurar -- respaldo-AAAA-MM-DD.sql`
4. Alternativa: importar el `.sql` desde el panel de la plataforma (phpMyAdmin / "Importar").

## 3. Apuntar el backend a la base nueva
Variables del backend: `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, más `JWT_SECRET`, `CORS_ORIGIN` (la URL de la página) y, si las usas, `BREVO_API_KEY`, `MAIL_FROM`, `GOOGLE_CLIENT_ID`.
Start command: `npm run setup && npm start`.

## 4. Dominio nuevo
- `CORS_ORIGIN` debe incluir el dominio nuevo.
- En Google Cloud, agrega el dominio como "origen autorizado de JavaScript".
- Si el frontend sigue en Netlify, `public/_redirects` debe apuntar a la URL nueva del backend.
