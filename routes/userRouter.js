const router = require('express').Router()
const auth = require('../authMiddleware/authmiddleware')
const {getUsers, addUsers, } = require('../controllers/userController');


router.get('/', auth, getUsers)
router.post('/',auth, addUsers)


module.exports = router