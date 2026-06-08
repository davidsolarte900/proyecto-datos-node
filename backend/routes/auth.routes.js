const express = require(`express`);//Importa el módulo principal de Express en el proyecto.
const router = express.Router();// Crea un objeto enrutador (router) para agrupar y gestionar rutas independientes.
const { registrar, login } = require(`../controllers/auth.controller`);//Importa la función controladora llamada registrar desde un archivo vecino para delegarle la lógica de negocio.
const { registerValidator } = require('../validators/auth.validator')
const validator =require('../middlewares/validate.middleware')

router.post('/registrar', registerValidator, validator, registrar);//Define una ruta que escucha peticiones HTTP de tipo POST en la dirección /registrar y ejecuta la función registrar cuando alguien accede.
router.post('/login', login);
module.exports = router;//Exporta el enrutador para que pueda ser utilizado y conectado en el archivo principal del servidor (como index.js).
