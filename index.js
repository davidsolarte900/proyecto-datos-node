const dotenv = require(`dotenv`); //Carga la librería para manejar variables de entorno ocultas (como contraseñas o puertos).
const express = require(`express`); // Importa Express, el framework que usas para crear el servidor web y las rutas.
const app = express(); // Inicializa la aplicación de Express para empezar a configurar el servidor.
const connectDB = require('./backend/config/db');// Importa una función propia que creaste en otro archivo para conectar tu base de datos (MongoDB).
const auth = require('./backend/routes/auth.routes');

dotenv.config({ path:'./backend/.env' });//Le dice a la aplicación la ruta exacta donde está guardado tu archivo secreto .env.
app.use(express.json()); //Permite que tu servidor entienda y procese datos que vengan en formato JSON (muy común al recibir datos de formularios o APIs).
connectDB(); //Ejecuta la función que importaste en la línea 4 para establecer la conexión con la base de datos.


app.use('/api/auth', auth); // sirve para conectar y activar las rutas de autenticación en tu servidor.Aquí tienes el desglose exacto de lo que hace cada parte:app.use(...): Es una función de Express que registra un "middleware" o un grupo de rutas en la aplicación para que el servidor las reconozca.'/api/auth': Es el prefijo global o la ruta base. Significa que cualquier petición que haga un usuario tendrá que empezar obligatoriamente con esa dirección en la URL.auth: Es el enrutador que importaste en la línea 5 (auth.routes.js).

const PORT = process.env.PORT;//Guarda en una variable el número de puerto que definiste dentro de tu archivo .env.
app.listen(PORT, () => { //Pone al servidor a escuchar activamente peticiones en el puerto asignado.
    console.log(`te conectaste al puerto ${PORT}`); //Muestra un mensaje de éxito en la terminal cuando el servidor ya está corriendo. Nota: 
    // Tienes un pequeño error de sintaxis aquí; debes usar comillas invertidas (`) en lugar de comillas simples (') para que ${PORT} muestre el número en vez del texto literal.
});


