const multimedia = require('../models/multimedia')
// Create Multimedia
exports.createMultimedia = async (req, res) => {
  try {
    const media = await Multimedia.create(req.body);
    res.status(201).json(media);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get All Multimedia
exports.getAllMultimedia = async (req, res) => {
  try {
    const media = await Multimedia.find();
    res.json(media);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get Single Multimedia
exports.getMultimediaById = async (req, res) => {
  try {
    const media = await Multimedia.findById(req.params.id);
    if (!media) return res.status(404).json({ error: "Not found" });
    res.json(media);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update Multimedia
exports.updateMultimedia = async (req, res) => {
  try {
    const media = await Multimedia.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(media);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete Multimedia
exports.deleteMultimedia = async (req, res) => {
  try {
    await Multimedia.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
