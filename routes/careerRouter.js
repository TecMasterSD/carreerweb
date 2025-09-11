const  express = require('express');
const router = express.Router();    
const careerController = require('../controllers/careerController');


// routers//

router.get('/' , careerController.getCareer);
router.post('/' , careerController.AddCareer);
router.put('/:id',careerController.updateCateer);
router.delete('/:id',careerController.deleteCareer);

module.exports = router;
