const db = require("../../db/connection");

// Obtener todas las filas de una tabla concreta
async function getTable(req, res) {
    let conn;
    try {
        conn = await db.getConnection();
        const { table } = req.params;

        // Validación de tablas permitidas (evita inyección SQL)
        const allowedTables = ['country', 'city', 'countrylanguage'];
        if (!allowedTables.includes(table)) {
            return res.status(400).json({ error: "Tabla no permitida" });
        }

        // ⚠ Usar backticks para nombres de tabla
        const rows = await conn.query(`SELECT * FROM \`${table}\` LIMIT 100`);
        res.json(rows);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    } finally {
        if (conn) conn.release();
    }
}

module.exports = { getTable };