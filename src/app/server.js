const pool = require('../../utils/pool');
const express = require('express');

const app = express();
const port = 3000;

app.use(express.static('src/public'));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');

});

app.get('/table/:table', async (req, res) => {
    const { table } = req.params;
    let conn;

    // Validación simple: evita inyección SQL
    const allowedTables = ['country', 'city', 'countrylanguage'];
    if (!allowedTables.includes(table)) {
        return res.status(400).send('Tabla no permitida');
    }

    try {
        conn = await pool.getConnection();
        const rows = await conn.query(`SELECT * FROM ${table} LIMIT 100`);
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error al conectar con la base de datos');
    } finally {
        if (conn) conn.release();
    }
});

app.use(express.static('src/public'));

app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);

});