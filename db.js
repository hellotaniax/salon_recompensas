const { Pool } = require('pg');

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'queens_recompensas_bd',
    password: 'admin',
    port: 5432,
});

module.exports = pool;
