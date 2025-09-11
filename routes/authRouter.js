const router = require('express').Router()
const {Register , Login} = require('../controllers/authController')



router.post('/Register', Register)
router.post('/Login', Login)


module.exports = router