const User = require('../models/users');

exports.getUsers = async (req , res) => {
    res.json(await User.find())
} 

exports.addUsers = async (req , res ) => {
    res.json(await User.create(req.body))
}
