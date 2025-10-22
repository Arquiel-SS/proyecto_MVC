const db = require("../db/connection");

// Obtener todas las filas de una tabla concreta
export const getTable = async (req, res) => {
    try {
        const { table } = req.params; // extrae el nombre de la tabla
        const [rows] = await db.query(`SELECT * FROM ??`, [table]); // evita inyección SQL
        res.json(rows);

    } catch (error) {
        res.status(500).json({ error: error.message });

    }
};