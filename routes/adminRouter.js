const  router = require('express').Router();
const adminController = require('../controllers/adminController');

router.get('/',adminController.getadmoin);
router.post('/',adminController.postadmin);
router.put('/:id',adminController.updateadmin);
router.delete('/:id',adminController.deleteadmin);

module.exports = router
