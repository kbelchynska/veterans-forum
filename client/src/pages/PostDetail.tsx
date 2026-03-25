import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Post, Comment } from '../types';
import { postsApi, commentsApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../context/AuthContext';
import CommentItem from '../components/CommentItem';
import './PostDetail.css';

const PostDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [postLoading, setPostLoading] = useState(true);
  const [commentsLoading, setCommentsLoading] = useState(true);
  const [postError, setPostError] = useState('');
  const [commentText, setCommentText] = useState('');
  const [commentSubmitting, setCommentSubmitting] = useState(false);
  const [commentError, setCommentError] = useState('');
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    if (!id) return;

    const fetchPost = async () => {
      try {
        const res = await postsApi.getById(id);
        setPost(res.data);
      } catch {
        setPostError('Публікацію не знайдено або сталася помилка.');
      } finally {
        setPostLoading(false);
      }
    };

    const fetchComments = async () => {
      try {
        const res = await commentsApi.getByPost(id);
        setComments(res.data);
      } catch {
        // silently fail
      } finally {
        setCommentsLoading(false);
      }
    };

    fetchPost();
    fetchComments();
  }, [id]);

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('uk-UA', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getInitials = (name: string): string => {
    return name
      .split(' ')
      .map((w) => w[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'veteran': return 'Ветеран';
      case 'admin': return 'Адміністратор';
      default: return 'Користувач';
    }
  };

  const getRoleBadgeClass = (role: string) => {
    switch (role) {
      case 'veteran': return 'badge-veteran';
      case 'admin': return 'badge-admin';
      default: return 'badge-user';
    }
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || !id) return;

    setCommentSubmitting(true);
    setCommentError('');
    try {
      const res = await commentsApi.create(id, { content: commentText.trim() });
      setComments((prev) => [...prev, res.data]);
      setCommentText('');
    } catch (err) {
      setCommentError(getErrorMessage(err));
    } finally {
      setCommentSubmitting(false);
    }
  };

  const handleCommentDelete = (commentId: string) => {
    setComments((prev) => prev.filter((c) => c._id !== commentId));
  };

  const handleDeletePost = async () => {
    if (!post || !id) return;
    if (!window.confirm('Ви впевнені, що хочете видалити цю публікацію? Ця дія незворотна.')) return;

    setDeleteLoading(true);
    try {
      await postsApi.delete(id);
      navigate('/');
    } catch (err) {
      alert(getErrorMessage(err));
      setDeleteLoading(false);
    }
  };

  const canDeletePost = post && user && (
    user._id === post.author?._id || user.role === 'admin'
  );

  if (postLoading) {
    return (
      <div className="post-detail-loading">
        <div className="loading-spinner"></div>
        <p>Завантаження публікації...</p>
      </div>
    );
  }

  if (postError || !post) {
    return (
      <div className="post-detail-error">
        <div className="container">
          <div className="error-state">
            <span className="empty-state-icon">😔</span>
            <h2>{postError || 'Публікацію не знайдено'}</h2>
            <p>Можливо, публікацію було видалено або вона не існує.</p>
            <Link to="/" className="btn btn-primary">
              ← Повернутися на головну
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="post-detail-page">
      <div className="container">
        <div className="post-detail-layout">
          {/* Main Content */}
          <article className="post-detail-main">
            {/* Breadcrumb */}
            <nav className="breadcrumb">
              <Link to="/" className="breadcrumb-link">Форум</Link>
              <span className="breadcrumb-sep">›</span>
              <Link
                to={`/?category=${post.category?.slug}`}
                className="breadcrumb-link"
              >
                {post.category?.icon} {post.category?.name}
              </Link>
              <span className="breadcrumb-sep">›</span>
              <span className="breadcrumb-current">{post.title}</span>
            </nav>

            {/* Post Header */}
            <header className="post-detail-header">
              <div className="post-detail-category-badge">
                <span>{post.category?.icon}</span>
                <span>{post.category?.name}</span>
              </div>
              <h1 className="post-detail-title">{post.title}</h1>

              <div className="post-detail-meta">
                <div className="post-detail-author">
                  <div className="avatar post-detail-avatar">
                    {getInitials(post.author?.username || 'U')}
                  </div>
                  <div className="post-detail-author-info">
                    <span className="post-author-name">{post.author?.username}</span>
                    <span className={`badge ${getRoleBadgeClass(post.author?.role)}`}>
                      {getRoleLabel(post.author?.role)}
                    </span>
                  </div>
                </div>

                <div className="post-detail-stats">
                  <span className="meta-item">
                    <span>📅</span>
                    {formatDate(post.createdAt)}
                  </span>
                  <span className="meta-item">
                    <span>👁</span>
                    {post.views} переглядів
                  </span>
                  <span className="meta-item">
                    <span>💬</span>
                    {comments.length} коментарів
                  </span>
                </div>
              </div>
            </header>

            {/* Post Content */}
            <div className="post-detail-content">
              <div className="post-content-text">
                {post.content.split('\n').map((paragraph, idx) =>
                  paragraph.trim() ? (
                    <p key={idx}>{paragraph}</p>
                  ) : (
                    <br key={idx} />
                  )
                )}
              </div>
            </div>

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="post-detail-tags">
                <span className="post-tags-label">Теги:</span>
                <div className="post-tags-list">
                  {post.tags.map((tag, idx) => (
                    <span key={idx} className="tag">#{tag}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            {canDeletePost && (
              <div className="post-detail-actions">
                <button
                  onClick={handleDeletePost}
                  disabled={deleteLoading}
                  className="btn btn-danger btn-sm"
                >
                  {deleteLoading ? 'Видалення...' : '🗑 Видалити публікацію'}
                </button>
              </div>
            )}

            {/* Comments */}
            <section className="comments-section">
              <div className="comments-header">
                <h2 className="comments-title">
                  Коментарі
                  <span className="comments-count">({comments.length})</span>
                </h2>
              </div>

              {/* Comment Form */}
              {isAuthenticated ? (
                <form onSubmit={handleCommentSubmit} className="comment-form">
                  <div className="comment-form-avatar">
                    <div className="avatar avatar-sm">
                      {getInitials(user?.username || 'U')}
                    </div>
                  </div>
                  <div className="comment-form-content">
                    <textarea
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Напишіть коментар..."
                      className="form-textarea comment-textarea"
                      rows={3}
                      required
                      minLength={2}
                      maxLength={1000}
                    />
                    {commentError && (
                      <div className="alert alert-error">{commentError}</div>
                    )}
                    <div className="comment-form-footer">
                      <span className="comment-char-count">
                        {commentText.length}/1000
                      </span>
                      <button
                        type="submit"
                        disabled={commentSubmitting || !commentText.trim()}
                        className="btn btn-primary btn-sm"
                      >
                        {commentSubmitting ? 'Надсилання...' : 'Надіслати коментар'}
                      </button>
                    </div>
                  </div>
                </form>
              ) : (
                <div className="comment-login-prompt">
                  <p>
                    <Link to="/login">Увійдіть</Link> або{' '}
                    <Link to="/register">зареєструйтеся</Link>, щоб залишити коментар.
                  </p>
                </div>
              )}

              {/* Comments List */}
              {commentsLoading ? (
                <div className="loading-section">
                  <div className="loading-spinner loading-spinner-sm"></div>
                  <span>Завантаження коментарів...</span>
                </div>
              ) : comments.length === 0 ? (
                <div className="comments-empty">
                  <span>💬</span>
                  <p>Поки що немає коментарів. Будьте першим!</p>
                </div>
              ) : (
                <div className="comments-list">
                  {comments.map((comment) => (
                    <CommentItem
                      key={comment._id}
                      comment={comment}
                      onDelete={handleCommentDelete}
                    />
                  ))}
                </div>
              )}
            </section>
          </article>

          {/* Sidebar */}
          <aside className="post-detail-sidebar">
            <div className="sidebar-card">
              <h3 className="sidebar-card-title">Про автора</h3>
              <div className="sidebar-author">
                <div className="avatar avatar-lg sidebar-author-avatar">
                  {getInitials(post.author?.username || 'U')}
                </div>
                <div>
                  <div className="sidebar-author-name">{post.author?.username}</div>
                  <span className={`badge ${getRoleBadgeClass(post.author?.role)}`}>
                    {getRoleLabel(post.author?.role)}
                  </span>
                </div>
              </div>
              {post.author?.createdAt && (
                <p className="sidebar-author-joined">
                  Учасник з {new Date(post.author.createdAt).toLocaleDateString('uk-UA', { month: 'long', year: 'numeric' })}
                </p>
              )}
            </div>

            <div className="sidebar-card">
              <h3 className="sidebar-card-title">Розділ</h3>
              <Link
                to={`/?category=${post.category?.slug}`}
                className="sidebar-category-link"
              >
                <span className="sidebar-category-icon">{post.category?.icon}</span>
                <div>
                  <div className="sidebar-category-name">{post.category?.name}</div>
                  <div className="sidebar-category-desc">{post.category?.description}</div>
                </div>
              </Link>
            </div>

            <div className="sidebar-card">
              <Link to="/" className="btn btn-outline w-full">
                ← Усі публікації
              </Link>
              {isAuthenticated && (
                <Link to="/create-post" className="btn btn-primary w-full mt-4">
                  + Написати пост
                </Link>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;
