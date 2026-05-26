const User = require(`../models/User`);
const bcryt = require(`bcrypt`);

const registrar = async(request, response) => {

try {
    const nombre = request.body.nombre;
    const email = request.body.email;
    const password = request.body.password;

    let user = await User.findOne({email: email});
    if(user) return response.status(400).json({msg:`el usuario ${email} ya exite en la base de datos`}); 

    await user.save();
} catch(error){
    response.status(500).json({error: error.message})
}
};
