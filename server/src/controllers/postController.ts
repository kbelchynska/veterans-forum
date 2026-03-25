import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import Post from '../models/Post';
import Category from '../models/Category';
import { AuthRequest } from '../middleware/auth';

export const getPosts = async (req: Request, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;
    const category = req.query.category as string;
    const search = req.query.search as string;

    const query: Record<string, unknown> = {};

    if (category) {
      const cat = await Category.findOne({ slug: category });
      if (cat) {
        query.category = cat._id;
      }
    }

    if (search) {
      query.$text = { $search: search };
    }

    const total = await Post.countDocuments(query);
    const posts = await Post.find(query)
      .populate('author', 'username role avatar')
      .populate('category', 'name slug icon')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      posts,
      total,
      page,
      pages: Math.ceil(total / limit),
      limit,
    });
  } catch (error) {
    console.error('GetPosts error:', error);
    res.status(500).json({ message: 'Помилка сервера при отриманні публікацій.' });
  }
};

export const getPostById = async (req: Request, res: Response): Promise<void> => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    )
      .populate('author', 'username role avatar createdAt')
      .populate('category', 'name slug icon');

    if (!post) {
      res.status(404).json({ message: 'Публікацію не знайдено.' });
      return;
    }

    res.json(post);
  } catch (error) {
    console.error('GetPostById error:', error);
    res.status(500).json({ message: 'Помилка сервера.' });
  }
};

export const createPost = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ message: 'Помилка валідації', errors: errors.array() });
      return;
    }

    const { title, content, category, tags } = req.body;

    const categoryDoc = await Category.findById(category);
    if (!categoryDoc) {
      res.status(400).json({ message: 'Категорію не знайдено.' });
      return;
    }

    const post = await Post.create({
      title,
      content,
      author: req.user?._id,
      category,
      tags: tags || [],
    });

    const populated = await post.populate([
      { path: 'author', select: 'username role avatar' },
      { path: 'category', select: 'name slug icon' },
    ]);

    res.status(201).json(populated);
  } catch (error) {
    console.error('CreatePost error:', error);
    res.status(500).json({ message: 'Помилка сервера при створенні публікації.' });
  }
};

export const updatePost = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      res.status(404).json({ message: 'Публікацію не знайдено.' });
      return;
    }

    if (post.author.toString() !== req.user?._id.toString() && req.user?.role !== 'admin') {
      res.status(403).json({ message: 'Недостатньо прав для редагування цієї публікації.' });
      return;
    }

    const { title, content, category, tags } = req.body;
    const updated = await Post.findByIdAndUpdate(
      req.params.id,
      { title, content, category, tags },
      { new: true, runValidators: true }
    )
      .populate('author', 'username role avatar')
      .populate('category', 'name slug icon');

    res.json(updated);
  } catch (error) {
    console.error('UpdatePost error:', error);
    res.status(500).json({ message: 'Помилка сервера при оновленні публікації.' });
  }
};

export const deletePost = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      res.status(404).json({ message: 'Публікацію не знайдено.' });
      return;
    }

    if (post.author.toString() !== req.user?._id.toString() && req.user?.role !== 'admin') {
      res.status(403).json({ message: 'Недостатньо прав для видалення цієї публікації.' });
      return;
    }

    await post.deleteOne();
    res.json({ message: 'Публікацію успішно видалено.' });
  } catch (error) {
    console.error('DeletePost error:', error);
    res.status(500).json({ message: 'Помилка сервера при видаленні публікації.' });
  }
};
