const router = require('express').Router();
const resoucresController = require('../controllers/resourcesController');

router.get('/', resoucresController.getresources);
router.post('/',resoucresController.postresources);
router.put('/' , resoucresController.updateresources);
router.delete('/', resoucresController.deleteresources);


module.exports = router