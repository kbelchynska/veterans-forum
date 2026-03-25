import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../context/AuthContext';
import './Register.css';

const Register: React.FC = () => {
  const navigate = useNavigate();
  const { register, isAuthenticated } = useAuth();

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'user' as 'veteran' | 'user',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  if (isAuthenticated) {
    navigate('/');
    return null;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = (): boolean => {
    const errors: Record<string, string> = {};

    if (!formData.username.trim()) {
      errors.username = "Введіть ім'я користувача.";
    } else if (formData.username.trim().length < 3) {
      errors.username = "Ім'я має містити мінімум 3 символи.";
    } else if (formData.username.trim().length > 30) {
      errors.username = "Ім'я має містити максимум 30 символів.";
    }

    if (!formData.email.trim()) {
      errors.email = 'Введіть email адресу.';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      errors.email = 'Введіть коректну email адресу.';
    }

    if (!formData.password) {
      errors.password = 'Введіть пароль.';
    } else if (formData.password.length < 6) {
      errors.password = 'Пароль має містити мінімум 6 символів.';
    }

    if (!formData.confirmPassword) {
      errors.confirmPassword = 'Підтвердіть пароль.';
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Паролі не співпадають.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validate()) return;

    setLoading(true);
    try {
      await register(
        formData.username.trim(),
        formData.email.trim().toLowerCase(),
        formData.password,
        formData.role
      );
      navigate('/');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const getPasswordStrength = (password: string): { label: string; color: string; width: string } => {
    if (!password) return { label: '', color: 'transparent', width: '0%' };
    if (password.length < 6) return { label: 'Слабкий', color: '#ef4444', width: '25%' };
    if (password.length < 10) return { label: 'Середній', color: '#f59e0b', width: '50%' };
    if (password.length < 14) return { label: 'Сильний', color: '#10b981', width: '75%' };
    return { label: 'Дуже сильний', color: '#059669', width: '100%' };
  };

  const passwordStrength = getPasswordStrength(formData.password);

  return (
    <div className="auth-page register-page">
      <div className="auth-container register-container">
        {/* Info Panel */}
        <div className="auth-info register-info">
          <div className="auth-info-content">
            <div className="auth-info-icon">🦸</div>
            <h2 className="auth-info-title">Ваша мужність — наша спільна сила</h2>
            <p className="auth-info-text">
              Зареєструйтесь як ветеран або звичайний користувач, щоб
              отримати доступ до всіх можливостей форуму.
            </p>
            <div className="auth-info-features">
              <div className="auth-info-feature">
                <span>🎖️</span>
                <span>Спеціальний статус для ветеранів</span>
              </div>
              <div className="auth-info-feature">
                <span>🔒</span>
                <span>Безпечна та конфіденційна спільнота</span>
              </div>
              <div className="auth-info-feature">
                <span>🤝</span>
                <span>Взаємна підтримка та допомога</span>
              </div>
              <div className="auth-info-feature">
                <span>📚</span>
                <span>Доступ до корисних ресурсів</span>
              </div>
            </div>
          </div>
        </div>

        {/* Form Card */}
        <div className="auth-card register-card">
          <div className="auth-header">
            <Link to="/" className="auth-logo">
              <span>🇺🇦</span>
              <span>Форум Ветеранів</span>
            </Link>
            <h1 className="auth-title">Реєстрація</h1>
            <p className="auth-subtitle">Створіть свій акаунт</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {error && (
              <div className="alert alert-error">
                <span>⚠️</span>
                <span>{error}</span>
              </div>
            )}

            {/* Username */}
            <div className="form-group">
              <label htmlFor="username" className="form-label">
                Ім'я користувача <span className="required">*</span>
              </label>
              <input
                id="username"
                name="username"
                type="text"
                value={formData.username}
                onChange={handleChange}
                placeholder="Ваше ім'я на форумі"
                className={`form-input ${fieldErrors.username ? 'error' : ''}`}
                autoComplete="username"
                maxLength={30}
              />
              {fieldErrors.username && (
                <span className="form-error">{fieldErrors.username}</span>
              )}
            </div>

            {/* Email */}
            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email адреса <span className="required">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className={`form-input ${fieldErrors.email ? 'error' : ''}`}
                autoComplete="email"
              />
              {fieldErrors.email && (
                <span className="form-error">{fieldErrors.email}</span>
              )}
            </div>

            {/* Role */}
            <div className="form-group">
              <label htmlFor="role" className="form-label">
                Тип акаунту <span className="required">*</span>
              </label>
              <div className="role-selector">
                <label className={`role-option ${formData.role === 'veteran' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="role"
                    value="veteran"
                    checked={formData.role === 'veteran'}
                    onChange={handleChange}
                    className="role-radio"
                  />
                  <span className="role-icon">🎖️</span>
                  <div className="role-info">
                    <span className="role-name">Ветеран</span>
                    <span className="role-desc">Учасник бойових дій</span>
                  </div>
                </label>
                <label className={`role-option ${formData.role === 'user' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="role"
                    value="user"
                    checked={formData.role === 'user'}
                    onChange={handleChange}
                    className="role-radio"
                  />
                  <span className="role-icon">👤</span>
                  <div className="role-info">
                    <span className="role-name">Звичайний користувач</span>
                    <span className="role-desc">Волонтер, родина, союзник</span>
                  </div>
                </label>
              </div>
            </div>

            {/* Password */}
            <div className="form-group">
              <label htmlFor="password" className="form-label">
                Пароль <span className="required">*</span>
              </label>
              <div className="password-input-wrapper">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Мінімум 6 символів"
                  className={`form-input password-input ${fieldErrors.password ? 'error' : ''}`}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? '🙈' : '👁'}
                </button>
              </div>
              {formData.password && (
                <div className="password-strength">
                  <div className="password-strength-bar">
                    <div
                      className="password-strength-fill"
                      style={{
                        width: passwordStrength.width,
                        backgroundColor: passwordStrength.color,
                      }}
                    ></div>
                  </div>
                  <span className="password-strength-label" style={{ color: passwordStrength.color }}>
                    {passwordStrength.label}
                  </span>
                </div>
              )}
              {fieldErrors.password && (
                <span className="form-error">{fieldErrors.password}</span>
              )}
            </div>

            {/* Confirm Password */}
            <div className="form-group">
              <label htmlFor="confirmPassword" className="form-label">
                Підтвердження пароля <span className="required">*</span>
              </label>
              <div className="password-input-wrapper">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Повторіть пароль"
                  className={`form-input password-input ${fieldErrors.confirmPassword ? 'error' : ''}`}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? '🙈' : '👁'}
                </button>
              </div>
              {fieldErrors.confirmPassword && (
                <span className="form-error">{fieldErrors.confirmPassword}</span>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full auth-submit-btn"
            >
              {loading ? (
                <>
                  <div className="loading-spinner loading-spinner-sm" style={{ borderTopColor: 'white' }}></div>
                  Реєстрація...
                </>
              ) : (
                'Зареєструватися'
              )}
            </button>
          </form>

          <div className="auth-footer">
            <p>
              Вже маєте акаунт?{' '}
              <Link to="/login" className="auth-link">
                Увійти
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
