import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import Comment from '../models/Comment';
import Post from '../models/Post';
import { AuthRequest } from '../middleware/auth';

export const getCommentsByPost = async (req: Request, res: Response): Promise<void> => {
  try {
    const { postId } = req.params;

    const post = await Post.findById(postId);
    if (!post) {
      res.status(404).json({ message: 'Публікацію не знайдено.' });
      return;
    }

    const comments = await Comment.find({ post: postId })
      .populate('author', 'username role avatar')
      .sort({ createdAt: 1 });

    res.json(comments);
  } catch (error) {
    console.error('GetCommentsByPost error:', error);
    res.status(500).json({ message: 'Помилка сервера при отриманні коментарів.' });
  }
};

export const createComment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ message: 'Помилка валідації', errors: errors.array() });
      return;
    }

    const { postId } = req.params;
    const { content } = req.body;

    const post = await Post.findById(postId);
    if (!post) {
      res.status(404).json({ message: 'Публікацію не знайдено.' });
      return;
    }

    const comment = await Comment.create({
      content,
      author: req.user?._id,
      post: postId,
    });

    const populated = await comment.populate('author', 'username role avatar');

    res.status(201).json(populated);
  } catch (error) {
    console.error('CreateComment error:', error);
    res.status(500).json({ message: 'Помилка сервера при створенні коментаря.' });
  }
};

export const deleteComment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) {
      res.status(404).json({ message: 'Коментар не знайдено.' });
      return;
    }

    if (comment.author.toString() !== req.user?._id.toString() && req.user?.role !== 'admin') {
      res.status(403).json({ message: 'Недостатньо прав для видалення цього коментаря.' });
      return;
    }

    await comment.deleteOne();
    res.json({ message: 'Коментар успішно видалено.' });
  } catch (error) {
    console.error('DeleteComment error:', error);
    res.status(500).json({ message: 'Помилка сервера при видаленні коментаря.' });
  }
};
