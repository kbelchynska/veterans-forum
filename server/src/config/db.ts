import mongoose from 'mongoose';
import Category from '../models/Category';

const seedCategories = async () => {
  const count = await Category.countDocuments();
  if (count > 0) return;

  const categories = [
    {
      name: 'Загальні питання',
      slug: 'general',
      description: 'Загальні питання та обговорення',
      icon: '💬',
    },
    {
      name: 'Правова допомога',
      slug: 'legal',
      description: 'Юридичні консультації та правова підтримка',
      icon: '⚖️',
    },
    {
      name: 'Соціальні виплати',
      slug: 'benefits',
      description: 'Пільги, виплати та соціальна підтримка',
      icon: '💰',
    },
    {
      name: 'Медична реабілітація',
      slug: 'medical',
      description: 'Медична допомога та реабілітація',
      icon: '🏥',
    },
    {
      name: 'Психологічна підтримка',
      slug: 'psychology',
      description: 'Психологічна допомога та підтримка',
      icon: '🧠',
    },
    {
      name: 'Освіта та працевлаштування',
      slug: 'education',
      description: 'Освітні програми та пошук роботи',
      icon: '📚',
    },
    {
      name: 'Житлові питання',
      slug: 'housing',
      description: 'Питання житла та майна',
      icon: '🏠',
    },
    {
      name: 'Протезування',
      slug: 'prosthetics',
      description: 'Протезування та технічні засоби реабілітації',
      icon: '🦾',
    },
  ];

  await Category.insertMany(categories);
  console.log('Categories seeded successfully');
};

const connectDB = async (): Promise<void> => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/veterans-forum';
    await mongoose.connect(mongoURI);
    console.log('MongoDB connected successfully');
    await seedCategories();
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

export default connectDB;
