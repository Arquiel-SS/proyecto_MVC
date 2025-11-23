const mariadb = require('mariadb');

const pool = mariadb.createPool({
    host: '127.0.0.1',
    user: 'node_user',
    password: '1234',
    database: 'world',
    connectionLimit: 5
    
});

module.exports = pool;