import { Router } from 'express';
import { body } from 'express-validator';
import { register, login, getMe } from '../controllers/authController';
import { protect } from '../middleware/auth';

const router = Router();

router.post(
  '/register',
  [
    body('username')
      .trim()
      .isLength({ min: 3, max: 30 })
      .withMessage("Ім'я користувача має бути від 3 до 30 символів"),
    body('email')
      .trim()
      .isEmail()
      .withMessage('Введіть коректний email'),
    body('password')
      .isLength({ min: 6 })
      .withMessage('Пароль має містити мінімум 6 символів'),
  ],
  register
);

router.post(
  '/login',
  [
    body('email').trim().isEmail().withMessage('Введіть коректний email'),
    body('password').notEmpty().withMessage('Пароль є обов\'язковим'),
  ],
  login
);

router.get('/me', protect, getMe);

export default router;
