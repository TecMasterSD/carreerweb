const  router = require('express').Router();
const adminController = require('../controllers/adminController');

router.get('/',adminController.getadmoin);
router.post('/',adminController.postadmin);
router.put('/',adminController.updateadmin);
router.delete('/',adminController.deleteadmin);

module.exports = router
