const router = require('express').Router();
const feedbackController = require('../controllers/feedbackController');


//routers // 

router.get('/',feedbackController.getfeedback);
router.post('/',feedbackController.postfeedback);
router.put('/:id' , feedbackController.updatefeedback);
router.delete('/:id' , feedbackController.deletefeedback);

module.exports = router 