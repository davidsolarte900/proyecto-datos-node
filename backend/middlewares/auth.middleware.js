const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    const token = req.header('autorization');

    if(!token) {
        return res.status(401).jason({
            msg: 'no hay token'
        })
    }
    try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded
    next ();
    } catch(error){
        return res.status(401).jason({
            msg: 'token invalido'
        })
    }
}