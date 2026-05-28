//define el Modelo y el Esquema para tus usuarios. Es el molde que le dice a MongoDB 
// exactamente qué datos debe tener cada usuario en la base de datos y qué reglas deben cumplir.

const mongoose = require(`mongoose`);//Importa Mongoose para poder usar sus herramientas de modelado de datos.

const userSchema = new mongoose.Schema({//Estructura las propiedades que tendrá cada documento de usuario. 
    nombre: {
        type: String, //debe ser texto
        required:true //Es obligatorio; no se puede crear un usuario sin nombre.
    },
    email:{
        type:String,
        required:true,
        unique: true
    },
    password: {
        type: String,
        required:true //Es obligatorio por seguridad.
    }
});

module.exports = mongoose.model(`User`,userSchema);//Transforma ese esquema o molde en un modelo funcional llamado 'User'. 
// Al exportarlo, permites que otros archivos (como tus controladores) 
// importen este modelo para crear, buscar, actualizar o borrar usuarios en la base de datos.