const router = require('express').Router()
const {Register , Login, ForgotPassword, ResetPassword} = require('../controllers/authController')



router.post('/Register', Register)
router.post('/Login', Login)
router.post('/ForgotPassword', ForgotPassword);
router.post('/ResetPassword', ResetPassword);


module.exports = router