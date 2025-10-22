const express = require("express");
const router = express.Router();
const { getTable, addRecord } = require("../controllers/tableController");

// Ruta para obtener todos los registros de una tabla
router.get("/:table", getTable);

// Ruta para añadir un nuevo registro
router.post("/:table", addRecord);

module.exports = router;