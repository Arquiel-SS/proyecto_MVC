const express = require("express");
const router = express.Router();
const { getTable } = require("../controllers/tableController");

// Ruta para obtener registros de una tabla
router.get("/:table", getTable);

module.exports = router;