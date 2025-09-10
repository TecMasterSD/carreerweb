const users = require('../models/users');
const jwt = require('jsonwebtoken')


module.exports = async (req , res , next ) => {
    const header = req.headers["authorisation"];

    if(!header) return res.status(401).json({msg: "m"})
        const token = header.split("")[1]

    try {
        const decoded = jwt.verify(token , process.env.JWT_SECRET)
        req.user = await users.findById(decoded.id).select("password")

        next();
    } catch (error) {
        res.status(401).json({msg: "mahrabni kari ap ka kama nahi ho sakta ha ap ka token sahi nahi ha "})
    }
}

