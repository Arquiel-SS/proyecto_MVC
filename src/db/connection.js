const mariadb = require('mariadb');

const pool = mariadb.createPool({
    host: '127.0.0.1',        // Importante: usar 127.0.0.1
    user: 'node_user',         // tu usuario de MariaDB
    password: 'tu_password',   // contraseña
    database: 'world',         // nombre de la BD
    connectionLimit: 5
    
});

module.exports = pool;