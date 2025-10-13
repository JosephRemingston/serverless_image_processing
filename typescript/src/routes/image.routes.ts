import express, { Router } from 'express';

const { convertImageToBytes, convertImageToBytesWithProcessing } = require('../controllers/image.controller');

const router: Router = express.Router();

// POST /api/image/convert - Convert image to bytes without processing
router.post('/convert', convertImageToBytes);

// POST /api/image/convert-processed - Convert image with Jimp processing
router.post('/convert-processed', convertImageToBytesWithProcessing);

export = router;