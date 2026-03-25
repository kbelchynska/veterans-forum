import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Category } from '../types';
import { postsApi, categoriesApi } from '../services/api';
import { getErrorMessage } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import './CreatePost.css';

const CreatePost: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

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
        setError(t.createPost.validation.loadError);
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
      setError(t.createPost.validation.titleRequired);
      return;
    }
    if (title.trim().length < 5) {
      setError(t.createPost.validation.titleMin);
      return;
    }
    if (!content.trim()) {
      setError(t.createPost.validation.contentRequired);
      return;
    }
    if (content.trim().length < 10) {
      setError(t.createPost.validation.contentMin);
      return;
    }
    if (!selectedCategory) {
      setError(t.createPost.validation.categoryRequired);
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
                ← {t.postDetail.backToForum}
              </Link>
              <h1 className="create-post-title">{t.createPost.title}</h1>
              <p className="create-post-subtitle">
                {t.createPost.subtitle}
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
                  {t.createPost.titleLabel} <span className="required">*</span>
                </label>
                <input
                  id="title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={t.createPost.titlePlaceholder}
                  className={`form-input ${error && !title.trim() ? 'error' : ''}`}
                  maxLength={200}
                  required
                />
                <div className="form-hint">
                  <span>{title.length}/200 {t.postDetail.chars}</span>
                </div>
              </div>

              {/* Category */}
              <div className="form-group">
                <label htmlFor="category" className="form-label">
                  {t.createPost.categoryLabel} <span className="required">*</span>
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
                    <option value="">{t.createPost.categorySelect}</option>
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
                  {t.createPost.contentLabel} <span className="required">*</span>
                </label>
                <textarea
                  id="content"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder={t.createPost.contentPlaceholder}
                  className="form-textarea create-post-textarea"
                  rows={12}
                  required
                  minLength={10}
                />
                <div className="form-hint">
                  <span>{content.length} {t.postDetail.chars}</span>
                  {content.length < 10 && content.length > 0 && (
                    <span className="form-error"> {t.createPost.contentMinHint}</span>
                  )}
                </div>
              </div>

              {/* Tags */}
              <div className="form-group">
                <label htmlFor="tags" className="form-label">
                  {t.createPost.tagsLabel} <span className="form-optional">{t.createPost.tagsOptional}</span>
                </label>
                <input
                  id="tags"
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder={t.createPost.tagsPlaceholder}
                  className="form-input"
                />
                <div className="form-hint">
                  {t.createPost.tagsHint}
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
                  {t.createPost.cancel}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-primary btn-lg"
                >
                  {submitting ? (
                    <>
                      <div className="loading-spinner loading-spinner-sm" style={{ borderTopColor: 'white' }}></div>
                      {t.createPost.publishing}
                    </>
                  ) : (
                    `📝 ${t.createPost.submit}`
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Tips Sidebar */}
          <aside className="create-post-sidebar">
            <div className="tips-card">
              <h3 className="tips-title">💡 {t.createPost.tips.title}</h3>
              <ul className="tips-list">
                <li>
                  <span className="tip-icon">✅</span>
                  <span>{t.createPost.tips.tip1}</span>
                </li>
                <li>
                  <span className="tip-icon">✅</span>
                  <span>{t.createPost.tips.tip2}</span>
                </li>
                <li>
                  <span className="tip-icon">✅</span>
                  <span>{t.createPost.tips.tip3}</span>
                </li>
                <li>
                  <span className="tip-icon">✅</span>
                  <span>{t.createPost.tips.tip4}</span>
                </li>
              </ul>
            </div>

            <div className="tips-card">
              <h3 className="tips-title">📋 {t.nav.rules}</h3>
              <p className="tips-text">
                {t.createPost.rulesReminder}{' '}
                <Link to="/info" className="tips-link">{t.createPost.rulesLink}</Link>.
              </p>
            </div>

            <div className="tips-card tips-card-blue">
              <h3 className="tips-title">{t.createPost.urgentHelp}</h3>
              <p className="tips-text">
                {t.createPost.tips.hotline.split(':')[0]}:{' '}
                <a href="tel:0800213160" className="tips-phone">
                  {t.createPost.tips.hotline.split(':')[1]}
                </a>
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
