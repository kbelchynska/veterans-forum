import React from 'react';
import { Link } from 'react-router-dom';
import { Post } from '../types';
import { useLanguage } from '../context/LanguageContext';
import './PostCard.css';

interface PostCardProps {
  post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const { t } = useLanguage();

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('uk-UA', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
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

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'veteran':
        return <span className="badge badge-veteran">{t.common.veteran}</span>;
      case 'admin':
        return <span className="badge badge-admin">{t.common.admin}</span>;
      default:
        return null;
    }
  };

  const truncateContent = (content: string, maxLength: number = 200): string => {
    if (content.length <= maxLength) return content;
    return content.slice(0, maxLength).trim() + '...';
  };

  return (
    <article className="post-card">
      <div className="post-card-header">
        <div className="post-card-category">
          <span className="category-icon">{post.category?.icon}</span>
          <span className="category-name">{post.category?.name}</span>
        </div>
        <div className="post-card-meta">
          <span className="meta-item">
            <span>👁</span>
            {post.views}
          </span>
          <span className="meta-item">
            <span>📅</span>
            {formatDate(post.createdAt)}
          </span>
        </div>
      </div>

      <Link to={`/posts/${post._id}`} className="post-card-title-link">
        <h2 className="post-card-title">{post.title}</h2>
      </Link>

      <p className="post-card-excerpt">
        {truncateContent(post.content)}
      </p>

      {post.tags && post.tags.length > 0 && (
        <div className="post-card-tags">
          {post.tags.slice(0, 3).map((tag, idx) => (
            <span key={idx} className="tag">#{tag}</span>
          ))}
          {post.tags.length > 3 && (
            <span className="tag">+{post.tags.length - 3}</span>
          )}
        </div>
      )}

      <div className="post-card-footer">
        <div className="post-card-author">
          <div className="avatar avatar-sm post-author-avatar">
            {getInitials(post.author?.username || 'U')}
          </div>
          <div className="author-info">
            <span className="author-name">{post.author?.username}</span>
            {getRoleBadge(post.author?.role)}
          </div>
        </div>
        <Link to={`/posts/${post._id}`} className="btn btn-outline btn-sm post-card-read-btn">
          {t.postCard.readMore} →
        </Link>
      </div>
    </article>
  );
};

export default PostCard;
