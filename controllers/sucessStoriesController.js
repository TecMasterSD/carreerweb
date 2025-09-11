const SuccessStory = require('../models/sucessStories'); // make sure file name is correct

// Get all stories
exports.getsuccessStory = async (req, res) => {
    try {
        const stories = await SuccessStory.find();
        res.status(200).json(stories);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Create a story
exports.postsuccessStory = async (req, res) => {
    try {
        const story = await SuccessStory.create(req.body);
        res.status(201).json(story);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Update a story
exports.updatesuccessStory = async (req, res) => {
    try {
        const storyId = req.params.id;
        const updatedStory = await SuccessStory.findByIdAndUpdate(storyId, req.body, { new: true });
        if (!updatedStory) return res.status(404).json({ error: "Story not found" });
        res.status(200).json(updatedStory);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Delete a story
exports.deletesuccessStory = async (req, res) => {
    try {
        const storyId = req.params.id;
        const deletedStory = await SuccessStory.findByIdAndDelete(storyId);
        if (!deletedStory) return res.status(404).json({ error: "Story not found" });
        res.status(200).json({ message: "Story deleted successfully" });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};
