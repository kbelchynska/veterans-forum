import { Request, Response } from 'express';
import Category from '../models/Category';

export const getCategories = async (_req: Request, res: Response): Promise<void> => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.json(categories);
  } catch (error) {
    console.error('GetCategories error:', error);
    res.status(500).json({ message: 'Помилка сервера при отриманні категорій.' });
  }
};

export const getCategoryBySlug = async (req: Request, res: Response): Promise<void> => {
  try {
    const category = await Category.findOne({ slug: req.params.slug });
    if (!category) {
      res.status(404).json({ message: 'Категорію не знайдено.' });
      return;
    }
    res.json(category);
  } catch (error) {
    console.error('GetCategoryBySlug error:', error);
    res.status(500).json({ message: 'Помилка сервера.' });
  }
};
