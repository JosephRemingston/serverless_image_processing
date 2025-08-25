const express = require("express");
const { detectLabelsFromFile } = require("../controllors/aiRecognition.controllor");
const { verifyJWT } = require("../middleware/auth.middleware");

const router = express.Router();

router.post("/labels", verifyJWT, detectLabelsFromFile);

module.exports = router;