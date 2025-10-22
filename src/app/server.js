const express = require("express");
const tableRoutes = require("./routes/tableRoutes");

const app = express();

app.use(express.json()); // Para interpretar JSON del body
app.use("/table", tableRoutes); // Rutas con prefijo /table

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
    
});