import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import './Register.css';

const Register: React.FC = () => {
  const navigate = useNavigate();
  const { register, isAuthenticated } = useAuth();
  const { t } = useLanguage();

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
      errors.username = t.register.validation.usernameRequired;
    } else if (formData.username.trim().length < 3) {
      errors.username = t.register.validation.usernameMin;
    } else if (formData.username.trim().length > 30) {
      errors.username = t.register.validation.usernameMax;
    }

    if (!formData.email.trim()) {
      errors.email = t.register.validation.emailRequired;
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      errors.email = t.register.validation.emailInvalid;
    }

    if (!formData.password) {
      errors.password = t.register.validation.passwordRequired;
    } else if (formData.password.length < 6) {
      errors.password = t.register.validation.passwordMin;
    }

    if (!formData.confirmPassword) {
      errors.confirmPassword = t.register.validation.confirmRequired;
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = t.register.validation.passwordMismatch;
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
    if (password.length < 6) return { label: t.register.passwordStrength.weak, color: '#ef4444', width: '25%' };
    if (password.length < 10) return { label: t.register.passwordStrength.fair, color: '#f59e0b', width: '50%' };
    if (password.length < 14) return { label: t.register.passwordStrength.good, color: '#10b981', width: '75%' };
    return { label: t.register.passwordStrength.strong, color: '#059669', width: '100%' };
  };

  const passwordStrength = getPasswordStrength(formData.password);

  return (
    <div className="auth-page register-page">
      <div className="auth-container register-container">
        {/* Info Panel */}
        <div className="auth-info register-info">
          <div className="auth-info-content">
            <div className="auth-info-icon">🦸</div>
            <h2 className="auth-info-title">{t.register.benefits.title}</h2>
            <p className="auth-info-text">
              {t.register.communityText}
            </p>
            <div className="auth-info-features">
              <div className="auth-info-feature">
                <span>🎖️</span>
                <span>{t.register.benefits.b2}</span>
              </div>
              <div className="auth-info-feature">
                <span>🔒</span>
                <span>{t.register.benefits.b4}</span>
              </div>
              <div className="auth-info-feature">
                <span>🤝</span>
                <span>{t.register.benefits.b1}</span>
              </div>
              <div className="auth-info-feature">
                <span>📚</span>
                <span>{t.register.benefits.b3}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Form Card */}
        <div className="auth-card register-card">
          <div className="auth-header">
            <Link to="/" className="auth-logo">
              <span>🇺🇦</span>
              <span>{t.common.siteTitle}</span>
            </Link>
            <h1 className="auth-title">{t.register.title}</h1>
            <p className="auth-subtitle">{t.register.subtitle}</p>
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
                {t.register.usernameLabel} <span className="required">*</span>
              </label>
              <input
                id="username"
                name="username"
                type="text"
                value={formData.username}
                onChange={handleChange}
                placeholder={t.register.usernamePlaceholder}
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
                {t.register.emailLabel} <span className="required">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={t.register.emailPlaceholder}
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
                {t.register.roleLabel} <span className="required">*</span>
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
                    <span className="role-name">{t.register.roleVeteran}</span>
                    <span className="role-desc">{t.register.roleVeteranDesc}</span>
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
                    <span className="role-name">{t.register.roleUser}</span>
                    <span className="role-desc">{t.register.roleUserDesc}</span>
                  </div>
                </label>
              </div>
            </div>

            {/* Password */}
            <div className="form-group">
              <label htmlFor="password" className="form-label">
                {t.register.passwordLabel} <span className="required">*</span>
              </label>
              <div className="password-input-wrapper">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder={t.register.passwordPlaceholder}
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
                {t.register.confirmPasswordLabel} <span className="required">*</span>
              </label>
              <div className="password-input-wrapper">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder={t.register.confirmPasswordPlaceholder}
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
                  {t.register.registering}
                </>
              ) : (
                t.register.submit
              )}
            </button>
          </form>

          <div className="auth-footer">
            <p>
              {t.register.hasAccount}{' '}
              <Link to="/login" className="auth-link">
                {t.register.loginLink}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
