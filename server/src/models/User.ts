import mongoose, { Document, Schema } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends Document {
  username: string;
  email: string;
  password: string;
  role: 'veteran' | 'user' | 'admin';
  avatar?: string;
  createdAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const UserSchema = new Schema<IUser>(
  {
    username: {
      type: String,
      required: [true, "Ім'я користувача є обов'язковим"],
      unique: true,
      trim: true,
      minlength: [3, "Ім'я користувача має містити мінімум 3 символи"],
      maxlength: [30, "Ім'я користувача має містити максимум 30 символів"],
    },
    email: {
      type: String,
      required: [true, 'Email є обов\'язковим'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Введіть коректний email'],
    },
    password: {
      type: String,
      required: [true, 'Пароль є обов\'язковим'],
      minlength: [6, 'Пароль має містити мінімум 6 символів'],
    },
    role: {
      type: String,
      enum: ['veteran', 'user', 'admin'],
      default: 'user',
    },
    avatar: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

// Hash password before saving
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password method
UserSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.model<IUser>('User', UserSchema);
