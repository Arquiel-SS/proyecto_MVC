const express = require("express");
const path = require("path");
const tableRoutes = require("./routes/tableRoutes");

const app = express();
const PORT = 3000;

app.use(express.json());

// Rutas API
app.use("/table", tableRoutes);

// Servir archivos estáticos (CSS, JS, imágenes)
app.use(express.static(path.join(__dirname, "../../public")));

// Ruta principal
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../../public/index.html"));
});

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
    
});