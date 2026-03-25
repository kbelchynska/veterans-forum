import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import './Login.css';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated } = useAuth();
  const { t } = useLanguage();

  const from = (location.state as { from?: { pathname: string } })?.from?.pathname || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Already logged in
  if (isAuthenticated) {
    navigate('/');
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError(t.login.validation.emailRequired);
      return;
    }
    if (!password) {
      setError(t.login.validation.passwordRequired);
      return;
    }

    setLoading(true);
    try {
      await login(email.trim().toLowerCase(), password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          {/* Header */}
          <div className="auth-header">
            <Link to="/" className="auth-logo">
              <span>🇺🇦</span>
              <span>{t.common.siteTitle}</span>
            </Link>
            <h1 className="auth-title">{t.login.title}</h1>
            <p className="auth-subtitle">{t.login.subtitle}</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="auth-form">
            {error && (
              <div className="alert alert-error">
                <span>⚠️</span>
                <span>{error}</span>
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                {t.login.emailLabel} <span className="required">*</span>
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.login.emailPlaceholder}
                className="form-input"
                autoComplete="email"
                required
              />
            </div>

            <div className="form-group">
              <div className="form-label-row">
                <label htmlFor="password" className="form-label">
                  {t.login.passwordLabel} <span className="required">*</span>
                </label>
              </div>
              <div className="password-input-wrapper">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t.login.passwordPlaceholder}
                  className="form-input password-input"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? t.login.hidePassword : t.login.showPassword}
                >
                  {showPassword ? '🙈' : '👁'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full auth-submit-btn"
            >
              {loading ? (
                <>
                  <div className="loading-spinner loading-spinner-sm" style={{ borderTopColor: 'white' }}></div>
                  {t.login.signingIn}
                </>
              ) : (
                t.login.submit
              )}
            </button>
          </form>

          <div className="auth-footer">
            <p>
              {t.login.noAccount}{' '}
              <Link to="/register" className="auth-link">
                {t.login.registerLink}
              </Link>
            </p>
          </div>
        </div>

        {/* Side Info */}
        <div className="auth-info">
          <div className="auth-info-content">
            <div className="auth-info-icon">🇺🇦</div>
            <h2 className="auth-info-title">{t.login.features.title}</h2>
            <p className="auth-info-text">
              {t.login.communityText}
            </p>
            <div className="auth-info-features">
              <div className="auth-info-feature">
                <span>💬</span>
                <span>{t.login.features.f2}</span>
              </div>
              <div className="auth-info-feature">
                <span>⚖️</span>
                <span>{t.login.features.f1}</span>
              </div>
              <div className="auth-info-feature">
                <span>❓</span>
                <span>{t.login.features.f3}</span>
              </div>
              <div className="auth-info-feature">
                <span>📋</span>
                <span>{t.login.features.f4}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
