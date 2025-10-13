import express, { Router } from 'express';

const { getUserProfile } = require('../controllers/user.controller');
const { verifyJWT } = require('../middleware/auth.middleware');

const router: Router = express.Router();

// GET /api/user/profile - Get authenticated user's profile
router.get('/profile', verifyJWT, getUserProfile);

export = router;