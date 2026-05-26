const mongoose = require(`monogoose`);

const userSchema = new mongoose.mongoose.Schema({
    nombre: {
        type: String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique: true
    },
    password: {
        type: String,
        required:true
    }
});

module.exports = mongoose.model(`User`,userSchema);