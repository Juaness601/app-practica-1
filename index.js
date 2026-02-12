// 1 Cargar la libreria
const express = require('express');
const app = express();
// configuracion del puerto local
const port = 3000;


//2. configuracion documento JSON
app.use(express.json());

// simulacion de una base de datos
const productos = [
  { id: 1, nombre: 'Pc Gamer', precio: 1200, disponible: true },
  { id: 2, nombre: 'Mouse ', precio: 25, disponible: true },
  { id: 3, nombre: 'Teclado ', precio: 80, disponible: false },
  { id: 4, nombre: 'Monitor 4K', precio: 450, disponible: true },
  { id: 5, nombre: 'Auriculares ', precio: 150, disponible: true },
];

// Estilo CSS  para mejorar el diseño
const miEstilo = `
<style>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;700&display=swap');
  
  body {

    
    font-family: 'Inter', sans-serif;
    background-color: #0f172a;
    color: #f1f5f9;
    margin: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    text-align: center;
  }
  .card {
    background: #1e293b;
    padding: 3rem;
    border-radius: 24px;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
    border: 1px solid rgba(255, 255, 255, 0.1);
    max-width: 450px;
    width: 90%;
  }
  h1 {
    margin: 0;
    font-size: 2.2rem;
    background: linear-gradient(90deg, #818cf8, #c084fc);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  h2 {
    color: #94a3b8;
    font-weight: 300;
    margin-top: 0.5rem;
  }
  .version-tag {
    display: inline-block;
    background: rgba(129, 140, 248, 0.1);
    color: #818cf8;
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: bold;
    margin: 1rem 0;
  }
  .ruta {
    margin-top: 1.5rem;
    padding: 12px;
    background: #0f172a;
    border-radius: 12px;
    font-family: 'Courier New', monospace;
    color: #38bdf8;
    font-size: 0.9rem;
  }
  a { color: #38bdf8; text-decoration: none; }
  a:hover { text-decoration: underline; }
</style>
`;

// Ruta Raíz
app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Pagina del Nene - Productos by Juanes V1</title>
        ${miEstilo}
      </head>
      <body>
        <div class="card">
          <h1>Pagina del Nene</h1>
          <h2>Productos by Juanes</h2>
          <div class="version-tag">VERSION V1</div>
          <p>Explora nuestro catálogo de tecnología directamente desde la API.</p>
          <div class="ruta">
            Endpoint: <a href="/api/v1/items">/api/v1/items</a>
          </div>
        </div>
      </body>
    </html>
  `);
});

// Ruta de Listado /api/v1/items
app.get('/api/v1/items', (req, res) => {
  res.json(productos);
});



// Ruta de Estado /api/v1/status
app.get('/api/v1/status', (req, res) => {
  res.json({
    version: 'v1.0.0',
    fecha: new Date().toLocaleString()
  });
});


//3. Crear ruta de prueba
app.get('/api/v1/Saludo', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Pagina del Nene - Saludo</title>
        ${miEstilo}
      </head>
      <body>
        <div class="card">
          <div style="font-size: 3rem; margin-bottom: 1rem;">👋</div>
          <h1>Pagina del Nene</h1>
          <p>¡Hola! Estás visualizando la sección de saludo.</p>
          <h2>Productos by Juanes</h2>
          <div class="version-tag">V1.0.0 - Stable</div>
          <br><br>
          <a href="/" style="font-size: 0.8rem; color: #64748b;">← Volver al inicio</a>
        </div>
      </body>
    </html>
  `);
});

// 4. Encender el servidor
app.listen(port, () => {
  console.log(`Servidor Activo en el puerto ${port}`);
});