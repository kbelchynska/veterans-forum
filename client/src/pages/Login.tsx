import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../context/AuthContext';
import './Login.css';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated } = useAuth();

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
      setError('Введіть email.');
      return;
    }
    if (!password) {
      setError('Введіть пароль.');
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
              <span>Форум Ветеранів</span>
            </Link>
            <h1 className="auth-title">Вхід до акаунту</h1>
            <p className="auth-subtitle">Введіть ваші дані для входу</p>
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
                Email адреса <span className="required">*</span>
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="form-input"
                autoComplete="email"
                required
              />
            </div>

            <div className="form-group">
              <div className="form-label-row">
                <label htmlFor="password" className="form-label">
                  Пароль <span className="required">*</span>
                </label>
              </div>
              <div className="password-input-wrapper">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Введіть пароль"
                  className="form-input password-input"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Сховати пароль' : 'Показати пароль'}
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
                  Вхід...
                </>
              ) : (
                'Увійти'
              )}
            </button>
          </form>

          <div className="auth-footer">
            <p>
              Не маєте акаунту?{' '}
              <Link to="/register" className="auth-link">
                Зареєструватися
              </Link>
            </p>
          </div>
        </div>

        {/* Side Info */}
        <div className="auth-info">
          <div className="auth-info-content">
            <div className="auth-info-icon">🇺🇦</div>
            <h2 className="auth-info-title">Ласкаво просимо до спільноти ветеранів</h2>
            <p className="auth-info-text">
              Приєднуйтесь до тисяч ветеранів, які знаходять підтримку, діляться
              досвідом та допомагають одне одному.
            </p>
            <div className="auth-info-features">
              <div className="auth-info-feature">
                <span>💬</span>
                <span>Обговорення та підтримка</span>
              </div>
              <div className="auth-info-feature">
                <span>⚖️</span>
                <span>Правова допомога</span>
              </div>
              <div className="auth-info-feature">
                <span>🏥</span>
                <span>Медична реабілітація</span>
              </div>
              <div className="auth-info-feature">
                <span>🧠</span>
                <span>Психологічна підтримка</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
