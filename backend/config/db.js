//El archivo db.js se encarga exclusivamente de gestionar la conexión entre tu aplicación de Node.js y
// tu base de datos de MongoDB usando la librería Mongoose.

const mongoose = require(`mongoose`);//Importa Mongoose, que es una herramienta (ODM) que facilita la comunicación, 
// creación de modelos y consultas a bases de datos MongoDB desde Node.js.
const connectDB = async () => { //Crea una función asíncrona llamada connectDB. Se usa async porque conectarse a una base de datos externa toma tiempo, 
// y esto evita que tu aplicación se congele mientras espera la respuesta.

//Este bloque sirve para intentar realizar una acción (try) y capturar el error (catch) en caso de que algo salga mal.
    try{
        await mongoose.connect(process.env.MONGO_URI);// Intenta conectarse a MongoDB. Utiliza la dirección secreta (URI) que tienes guardada en tu archivo .env bajo el nombre MONGO_URI. El await espera pacientemente a que la conexión sea exitosa antes de pasar a la siguiente línea.
        console.log(`te conectaste a mongo`);//Si la conexión de la línea anterior funciona perfectamente, se salta el bloque catch y muestra este mensaje de éxito en tu consola.
    }catch (error) {
        console.error (`error en mongodb: ${error}`);
    }//Si la conexión falla (por ejemplo, si el internet se cae o la contraseña en .env está mal), el código se detiene inmediatamente, salta aquí y te muestra en pantalla el error exacto que ocurrió
};

//Exporta esta función para que pueda ser utilizada en otros archivos de tu proyecto. Gracias a esta línea, pudiste importarla y ejecutarla dentro de tu archivo index.js en el paso anterior.
module.exports = connectDB;