import { Router } from 'express';
import { body } from 'express-validator';
import { getCommentsByPost, createComment, deleteComment } from '../controllers/commentController';
import { protect } from '../middleware/auth';

const router = Router();

router.get('/post/:postId', getCommentsByPost);

router.post(
  '/post/:postId',
  protect,
  [
    body('content')
      .trim()
      .isLength({ min: 2, max: 1000 })
      .withMessage('Коментар має бути від 2 до 1000 символів'),
  ],
  createComment
);

router.delete('/:id', protect, deleteComment);

export default router;
