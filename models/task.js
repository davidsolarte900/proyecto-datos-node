const mongoose = required(`mongoose`);

const taskSchema = new mongoose.Schema({
    titulo : {
        type: String,
        require: [true, `titulo es obligatorio `]
    },
    completado : {
        type: Boolean,
        default:false
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:`User`,
        required:[true,`el user es obligatiorio`]
    }
});

module.exports = mongoose.model('Task', taskSchema);