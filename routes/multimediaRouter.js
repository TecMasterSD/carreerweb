const express = require("express");
const router = express.Router();

// import controller
const multimediaController = require("../controllers/multimediaController");

router.post("/", multimediaController.createMultimedia);
router.get("/", multimediaController.getAllMultimedia);
router.get("/:id", multimediaController.getMultimediaById);
router.put("/:id", multimediaController.updateMultimedia);
router.delete("/:id", multimediaController.deleteMultimedia);

module.exports = router;
