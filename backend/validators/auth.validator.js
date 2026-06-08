const {body} = require('express-validator');

const registerValidator = [
    body('nombre')
        .notEmpty().withMessage('el nombre es obligatorio')
        .isLength({min: 3}).withMessage('minimo 3 caracteres'),

    body('email')
        .notEmpty().withMessage('el email es obligatorio')
        .isEmail().withMessage('debes enviar un email valido'),
    body('contraseña')
        .notEmpty().withMessage('la constraseña es obligatoria')
        .isStrongPassword().withMessage('la contraseña debe tener minimo 8 caracteres, entre mayusculas, minusculas, numeros y caracter especial')
];

module.exports = {
    registerValidator
}