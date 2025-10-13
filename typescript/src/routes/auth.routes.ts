import express, { Router } from 'express';

const { signup, confirmUser, signin } = require('../controllers/auth.controller');

const router: Router = express.Router();

// POST /api/auth/signup - User registration
router.post('/signup', signup);

// POST /api/auth/confirm-user - Email confirmation
router.post('/confirm-user', confirmUser);

// POST /api/auth/signin - User login
router.post('/signin', signin);

export = router;