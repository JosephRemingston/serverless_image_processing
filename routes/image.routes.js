const express = require("express");
const { convertImageToBytes, convertImageToBytesWithProcessing } = require("../controllors/image.controllor");

const router = express.Router();

router.post("/convert", convertImageToBytes);
router.post("/convert-processed", convertImageToBytesWithProcessing);

module.exports = router;