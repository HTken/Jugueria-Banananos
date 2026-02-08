const express = require('express');
const cors = require('cors'); // <--- Importar
const app = express();

app.use(cors()); // <--- ¡ACTÍVALO AQUÍ! antes de las rutas
app.use(express.json());

// Tus rutas de productos aquí...

app.use('/api/productos', require('./routes/productos.routes'));

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`✅ Servidor activo en: http://localhost:${PORT}`);
});