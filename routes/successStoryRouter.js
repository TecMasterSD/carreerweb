const express = require('express');
const router = express.Router();
const successStoryController = require('../controllers/sucessStoriesController');

router.get('/', successStoryController.getsuccessStory);
router.post('/', successStoryController.postsuccessStory);
router.put('/:id', successStoryController.updatesuccessStory);
router.delete('/:id', successStoryController.deletesuccessStory);

module.exports = router;
