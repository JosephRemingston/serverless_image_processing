import express, { Router } from 'express';

const { detectLabelsFromFile } = require('../controllers/aiRecognition.controller');
const { verifyJWT } = require('../middleware/auth.middleware');

const router: Router = express.Router();

// POST /api/rekognition/labels - Detect labels in uploaded image (requires authentication)
router.post('/labels', verifyJWT, detectLabelsFromFile);

export = router;