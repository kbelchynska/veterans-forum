import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Category } from '../types';
import { postsApi, categoriesApi } from '../services/api';
import { getErrorMessage } from '../context/AuthContext';
import './CreatePost.css';

const CreatePost: React.FC = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await categoriesApi.getAll();
        setCategories(res.data);
      } catch {
        setError('Не вдалося завантажити категорії.');
      } finally {
        setCategoriesLoading(false);
      }
    };
    fetchCategories();
  }, []);

  const parseTags = (input: string): string[] => {
    return input
      .split(/[,\s]+/)
      .map((tag) => tag.replace(/^#/, '').trim().toLowerCase())
      .filter((tag) => tag.length > 0 && tag.length <= 30)
      .slice(0, 10);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Введіть заголовок публікації.');
      return;
    }
    if (title.trim().length < 5) {
      setError('Заголовок має містити мінімум 5 символів.');
      return;
    }
    if (!content.trim()) {
      setError('Введіть зміст публікації.');
      return;
    }
    if (content.trim().length < 10) {
      setError('Зміст має містити мінімум 10 символів.');
      return;
    }
    if (!selectedCategory) {
      setError('Виберіть категорію.');
      return;
    }

    setSubmitting(true);
    try {
      const tags = parseTags(tagsInput);
      const res = await postsApi.create({
        title: title.trim(),
        content: content.trim(),
        category: selectedCategory,
        tags,
      });
      navigate(`/posts/${res.data._id}`);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="create-post-page">
      <div className="container">
        <div className="create-post-layout">
          {/* Form */}
          <div className="create-post-main">
            <div className="create-post-header">
              <Link to="/" className="create-post-back">
                ← Назад до форуму
              </Link>
              <h1 className="create-post-title">Нова публікація</h1>
              <p className="create-post-subtitle">
                Поділіться своїм досвідом, задайте питання або допоможіть іншим
              </p>
            </div>

            <form onSubmit={handleSubmit} className="create-post-form card card-body">
              {error && (
                <div className="alert alert-error">
                  <span>⚠️</span>
                  <span>{error}</span>
                </div>
              )}

              {/* Title */}
              <div className="form-group">
                <label htmlFor="title" className="form-label">
                  Заголовок <span className="required">*</span>
                </label>
                <input
                  id="title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Введіть заголовок вашої публікації..."
                  className={`form-input ${error && !title.trim() ? 'error' : ''}`}
                  maxLength={200}
                  required
                />
                <div className="form-hint">
                  <span>{title.length}/200 символів</span>
                </div>
              </div>

              {/* Category */}
              <div className="form-group">
                <label htmlFor="category" className="form-label">
                  Категорія <span className="required">*</span>
                </label>
                {categoriesLoading ? (
                  <div className="skeleton" style={{ height: '48px', borderRadius: '8px' }}></div>
                ) : (
                  <select
                    id="category"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="form-select"
                    required
                  >
                    <option value="">Виберіть категорію...</option>
                    {categories.map((cat) => (
                      <option key={cat._id} value={cat._id}>
                        {cat.icon} {cat.name}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {/* Content */}
              <div className="form-group">
                <label htmlFor="content" className="form-label">
                  Зміст публікації <span className="required">*</span>
                </label>
                <textarea
                  id="content"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Опишіть вашу ситуацію, питання або досвід докладно. Чим більше деталей ви надасте, тим більш корисні відповіді ви отримаєте..."
                  className="form-textarea create-post-textarea"
                  rows={12}
                  required
                  minLength={10}
                />
                <div className="form-hint">
                  <span>{content.length} символів</span>
                  {content.length < 10 && content.length > 0 && (
                    <span className="form-error"> — мінімум 10 символів</span>
                  )}
                </div>
              </div>

              {/* Tags */}
              <div className="form-group">
                <label htmlFor="tags" className="form-label">
                  Теги <span className="form-optional">(необов'язково)</span>
                </label>
                <input
                  id="tags"
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="ветеран, реабілітація, пільги (розділіть комами)"
                  className="form-input"
                />
                <div className="form-hint">
                  Введіть теги через кому або пробіл. Максимум 10 тегів.
                </div>
                {tagsInput && (
                  <div className="tags-preview">
                    {parseTags(tagsInput).map((tag, idx) => (
                      <span key={idx} className="tag">#{tag}</span>
                    ))}
                  </div>
                )}
              </div>

              {/* Submit */}
              <div className="create-post-actions">
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="btn btn-ghost"
                  disabled={submitting}
                >
                  Скасувати
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-primary btn-lg"
                >
                  {submitting ? (
                    <>
                      <div className="loading-spinner loading-spinner-sm" style={{ borderTopColor: 'white' }}></div>
                      Публікація...
                    </>
                  ) : (
                    '📝 Опублікувати'
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Tips Sidebar */}
          <aside className="create-post-sidebar">
            <div className="tips-card">
              <h3 className="tips-title">💡 Поради для хорошої публікації</h3>
              <ul className="tips-list">
                <li>
                  <span className="tip-icon">✅</span>
                  <span>Вказуйте чіткий та конкретний заголовок</span>
                </li>
                <li>
                  <span className="tip-icon">✅</span>
                  <span>Описуйте вашу ситуацію детально</span>
                </li>
                <li>
                  <span className="tip-icon">✅</span>
                  <span>Вибирайте правильну категорію</span>
                </li>
                <li>
                  <span className="tip-icon">✅</span>
                  <span>Додавайте теги для кращого пошуку</span>
                </li>
                <li>
                  <span className="tip-icon">✅</span>
                  <span>Будьте ввічливими та поважайте інших</span>
                </li>
                <li>
                  <span className="tip-icon">❌</span>
                  <span>Не публікуйте особисті дані</span>
                </li>
                <li>
                  <span className="tip-icon">❌</span>
                  <span>Не розповсюджуйте дезінформацію</span>
                </li>
              </ul>
            </div>

            <div className="tips-card">
              <h3 className="tips-title">📋 Правила форуму</h3>
              <p className="tips-text">
                Перш ніж публікувати, ознайомтесь із{' '}
                <Link to="/info" className="tips-link">правилами форуму</Link>.
              </p>
            </div>

            <div className="tips-card tips-card-blue">
              <h3 className="tips-title">🆘 Потрібна термінова допомога?</h3>
              <p className="tips-text">
                Гаряча лінія підтримки ветеранів:{' '}
                <a href="tel:1595" className="tips-phone">1595</a>
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
