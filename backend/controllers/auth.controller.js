//contiene la lógica de negocio para la autenticación. 
// En este fragmento estás programando la función para registrar nuevos usuarios en tu base de datos.

const User = require(`../models/User`);// Importa el modelo de usuario que creamos en el paso anterior para interactuar con la base de datos.
const bcryt = require(`bcrypt`);//Importa la librería para encriptar contraseñas (aunque no la estás usando todavía en este fragmento)
const jwt = require('jsonwebtoken') 

const registrar = async(request, response) => { //Define la función asíncrona que recibirá la petición (request) del cliente y enviará la respuesta (response).
    //Extracción de datos:Extraes el nombre, email y password que el cliente envía desde el formulario de registro (request.body).
try {
    const nombre = request.body.nombre;
    const email = request.body.email;
    const password = request.body.password;

    let user =  await User.findOne({email: email});// Busca en la base de datos si ya existe alguien registrado con ese correo.
    if(user) return response.status(400).json({msg:`el usuario ${email} ya exite en la base de datos`}); //Si encuentra un usuario (if(user) es verdadero), 
    // detiene la ejecución y responde con un error 400 (Bad Request) avisando que el correo ya está registrado.

    const hashPassword = await bcryt.hash(password, 10);

    user = new User({
        nombre: nombre,
        email: email,
        password: hashPassword

    });

    await user.save(); //alerta error:await user.save();: Esto te va a dar un error en la aplicación. La variable user en este punto es null
    //  (porque si hubiera tenido datos, el return de la línea 12 habría cortado la ejecución). No puedes guardar algo que es null. Tampoco estás encriptando la contraseña ni creando la instancia del usuario.Cómo corregirlo: Antes de guardar, debes crear el nuevo usuario con los datos recibidos.
    
    return response.status(201).json({
        msg:"el usuario se ha registrado correctamente"
    
    });
} catch(error){

    return response.status(500).json({error: error.message}) //Si el servidor falla internamente por cualquier motivo, responde con un código de estado 500 (Server Error) y el mensaje del fallo.
}
};

const login = async(request, response) => {
    try {
        const {email, password} = request.body;
        const user = await User .findOne({email});
        if(!user) return response.status(400).json({msg: 'usuario no existe'});

        const passwordsCoinciden = await bcryt.compare(password, user.password);
        if(!passwordsCoinciden) return response.status(400).json({msg: 'contraseña incorrecta'});
        
        const token = jwt.sign(
            {id:user._id},
            process.env.JWT_SECRET,
            {expiresIn: '1h'}
        )

        response.json({
            token
        })
    }catch(error) {
        return response.status(500).json({ error: error.message});
    }

}

module.exports = {
    registrar,
    login
}


// //try {
//     const { nombre, email, password } = request.body; // Forma corta y limpia de extraer datos

//     // 1. Validar si el usuario ya existe
//     let user = await User.findOne({ email });
//     if (user) return response.status(400).json({ msg: `El usuario ${email} ya existe` });

//     // 2. Crear la instancia del nuevo usuario con el modelo
//     user = new User({ nombre, email, password });

//     // 3. Encriptar la contraseña antes de guardar (Usando bcrypt)
//     const salt = await bcrypt.genSalt(10);
//     user.password = await bcrypt.hash(password, salt);

//     // 4. Ahora sí, guardar en la base de datos
//     await user.save();

//     // 5. Responder al cliente que todo salió bien
//     response.status(201).json({ msg: "Usuario registrado con éxito" });

// } catch (error) {
//     response.status(500).json({ error: error.message });
// }