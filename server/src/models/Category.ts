import mongoose, { Document, Schema } from 'mongoose';

export interface ICategory extends Document {
  name: string;
  slug: string;
  description: string;
  icon: string;
  createdAt: Date;
}

const CategorySchema = new Schema<ICategory>(
  {
    name: {
      type: String,
      required: [true, 'Назва категорії є обов\'язковою'],
      unique: true,
      trim: true,
    },
    slug: {
      type: String,
      required: [true, 'Slug є обов\'язковим'],
      unique: true,
      trim: true,
      lowercase: true,
    },
    description: {
      type: String,
      required: [true, 'Опис категорії є обов\'язковим'],
      trim: true,
    },
    icon: {
      type: String,
      default: '📋',
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<ICategory>('Category', CategorySchema);
