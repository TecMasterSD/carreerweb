const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload");
const Resource = require("../models/resources");

// upload & save resource
router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const newResource = new Resource({
      Title: req.body.Title,
      Category: req.body.Category,
      Description: req.body.Description,
      File_Url: req.file.path, // multer se path milta hai
      Tags: req.body.Tags ? req.body.Tags.split(",") : [],
      Created_By: req.body.Created_By
    });

    await newResource.save();
    res.status(201).json(newResource);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
