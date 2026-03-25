import mongoose, { Document, Schema, Types } from 'mongoose';

export interface IPost extends Document {
  title: string;
  content: string;
  author: Types.ObjectId;
  category: Types.ObjectId;
  tags: string[];
  views: number;
  createdAt: Date;
  updatedAt: Date;
}

const PostSchema = new Schema<IPost>(
  {
    title: {
      type: String,
      required: [true, 'Заголовок є обов\'язковим'],
      trim: true,
      minlength: [5, 'Заголовок має містити мінімум 5 символів'],
      maxlength: [200, 'Заголовок має містити максимум 200 символів'],
    },
    content: {
      type: String,
      required: [true, 'Зміст публікації є обов\'язковим'],
      minlength: [10, 'Зміст має містити мінімум 10 символів'],
    },
    author: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Автор є обов\'язковим'],
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Категорія є обов\'язковою'],
    },
    tags: {
      type: [String],
      default: [],
    },
    views: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Text index for search
PostSchema.index({ title: 'text', content: 'text', tags: 'text' });

export default mongoose.model<IPost>('Post', PostSchema);
