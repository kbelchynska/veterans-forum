import React, { useState } from 'react';
import { Comment } from '../types';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { commentsApi } from '../services/api';
import { getErrorMessage } from '../context/AuthContext';

interface CommentItemProps {
  comment: Comment;
  onDelete: (id: string) => void;
}

const CommentItem: React.FC<CommentItemProps> = ({ comment, onDelete }) => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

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

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'veteran':
        return <span className="badge badge-veteran" style={{ fontSize: '0.65rem' }}>{t.common.veteran}</span>;
      case 'admin':
        return <span className="badge badge-admin" style={{ fontSize: '0.65rem' }}>{t.common.admin}</span>;
      default:
        return null;
    }
  };

  const canDelete = user && (user._id === comment.author?._id || user.role === 'admin');

  const handleDelete = async () => {
    if (!window.confirm(t.comment.deleteConfirm)) return;
    setDeleting(true);
    setError('');
    try {
      await commentsApi.delete(comment._id);
      onDelete(comment._id);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="comment-item">
      <div className="comment-avatar">
        <div className="avatar avatar-sm comment-author-avatar">
          {getInitials(comment.author?.username || 'U')}
        </div>
      </div>
      <div className="comment-body">
        <div className="comment-header">
          <div className="comment-author-info">
            <span className="comment-author-name">{comment.author?.username}</span>
            {getRoleBadge(comment.author?.role)}
          </div>
          <div className="comment-actions">
            <span className="comment-date">{formatDate(comment.createdAt)}</span>
            {canDelete && (
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="comment-delete-btn"
                title={t.comment.delete}
              >
                {deleting ? '...' : '✕'}
              </button>
            )}
          </div>
        </div>
        <p className="comment-content">{comment.content}</p>
        {error && (
          <div className="alert alert-error" style={{ marginTop: '8px', padding: '8px 12px' }}>
            {error}
          </div>
        )}
      </div>

      <style>{`
        .comment-item {
          display: flex;
          gap: 12px;
          padding: 16px 0;
          border-bottom: 1px solid var(--color-border);
        }
        .comment-item:last-child {
          border-bottom: none;
        }
        .comment-avatar {
          flex-shrink: 0;
        }
        .comment-author-avatar {
          background: linear-gradient(135deg, #60a5fa, var(--color-blue));
        }
        .comment-body {
          flex: 1;
          min-width: 0;
        }
        .comment-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 8px;
          flex-wrap: wrap;
        }
        .comment-author-info {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }
        .comment-author-name {
          font-weight: 600;
          font-size: 0.875rem;
          color: var(--color-dark);
        }
        .comment-actions {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }
        .comment-date {
          font-size: 0.75rem;
          color: var(--color-gray);
          white-space: nowrap;
        }
        .comment-delete-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: var(--color-gray);
          font-size: 0.75rem;
          padding: 2px 6px;
          border-radius: var(--radius-sm);
          transition: all var(--transition-fast);
          line-height: 1;
        }
        .comment-delete-btn:hover:not(:disabled) {
          background-color: #fee2e2;
          color: var(--color-error);
        }
        .comment-delete-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .comment-content {
          font-size: 0.9375rem;
          color: var(--color-dark-2);
          line-height: 1.7;
          word-break: break-word;
          white-space: pre-wrap;
        }
      `}</style>
    </div>
  );
};

export default CommentItem;
