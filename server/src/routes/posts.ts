import { Router } from 'express';
import { body } from 'express-validator';
import { getPosts, getPostById, createPost, updatePost, deletePost } from '../controllers/postController';
import { protect } from '../middleware/auth';

const router = Router();

router.get('/', getPosts);
router.get('/:id', getPostById);

router.post(
  '/',
  protect,
  [
    body('title')
      .trim()
      .isLength({ min: 5, max: 200 })
      .withMessage('Заголовок має бути від 5 до 200 символів'),
    body('content')
      .trim()
      .isLength({ min: 10 })
      .withMessage('Зміст має містити мінімум 10 символів'),
    body('category').notEmpty().withMessage('Категорія є обов\'язковою'),
  ],
  createPost
);

router.put('/:id', protect, updatePost);
router.delete('/:id', protect, deletePost);

export default router;
