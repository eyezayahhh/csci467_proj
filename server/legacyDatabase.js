require('dotenv').config();

const mysql = require('mysql2/promise');

const legacyPool = mysql.createPool
({
    host: process.env.LEGACY_DB_HOST,
    port: Number(process.env.LEGACY_DB_PORT || 3306),
    user: process.env.LEGACY_DB_USER,
    password: process.env.LEGACY_DB_PASSWORD,
    database: process.env.LEGACY_DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
});

// queries legacy customers
async function legacyQuery(sql, params = [])
{
    const [rows] = await legacyPool.execute(sql, params);
    return rows;
}

module.exports = { legacyQuery, legacyPool };