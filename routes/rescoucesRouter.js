const router = require('express').Router();
const resoucresController = require('../controllers/resourcesController');

router.get('/', resoucresController.getresources);
router.post('/',resoucresController.postresources);
router.put('/:id' , resoucresController.updateresources);
router.delete('/:id', resoucresController.deleteresources);


module.exports = router