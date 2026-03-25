import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import './Navbar.css';

const Navbar: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { t, language, toggleLanguage } = useLanguage();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [navigate]);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((w) => w[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'veteran': return t.common.veteran;
      case 'admin': return t.common.admin;
      default: return t.common.user;
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={() => setMenuOpen(false)}>
          <span className="navbar-logo-icon">🇺🇦</span>
          <span className="navbar-logo-text">
            <span className="logo-main">Форум</span>
            <span className="logo-sub">Ветеранів</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="navbar-links">
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            {t.nav.forum}
          </NavLink>
          <NavLink to="/rights" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            {t.nav.rights}
          </NavLink>
          <NavLink to="/laws" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            {t.nav.laws}
          </NavLink>
          <NavLink to="/info" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            {t.nav.rules}
          </NavLink>
        </div>

        {/* Desktop Auth */}
        <div className="navbar-auth">
          <button className="lang-toggle" onClick={toggleLanguage}>
            {language === 'uk' ? 'EN' : 'UA'}
          </button>
          {isAuthenticated && user ? (
            <>
              <Link to="/create-post" className="btn btn-secondary btn-sm">
                + {t.nav.createPost}
              </Link>
              <div className="navbar-user">
                <div className="avatar avatar-sm navbar-avatar">
                  {getInitials(user.username)}
                </div>
                <div className="navbar-user-info">
                  <span className="navbar-username">{user.username}</span>
                  <span className="navbar-role">{getRoleLabel(user.role)}</span>
                </div>
                <button onClick={handleLogout} className="btn btn-ghost btn-sm">
                  {t.nav.logout}
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline btn-sm">
                {t.nav.login}
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                {t.nav.register}
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          className={`navbar-hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Відкрити меню"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`navbar-mobile-menu ${menuOpen ? 'open' : ''}`}>
        <NavLink
          to="/"
          end
          className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
          onClick={() => setMenuOpen(false)}
        >
          🏠 {t.nav.forum}
        </NavLink>
        <NavLink
          to="/rights"
          className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
          onClick={() => setMenuOpen(false)}
        >
          ⚖️ {t.nav.rights}
        </NavLink>
        <NavLink
          to="/laws"
          className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
          onClick={() => setMenuOpen(false)}
        >
          📋 {t.nav.laws}
        </NavLink>
        <NavLink
          to="/info"
          className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
          onClick={() => setMenuOpen(false)}
        >
          ℹ️ {t.nav.rules}
        </NavLink>

        <div className="mobile-menu-divider"></div>

        <button className="lang-toggle" onClick={toggleLanguage} style={{ margin: '4px 16px' }}>
          {language === 'uk' ? 'EN' : 'UA'}
        </button>

        {isAuthenticated && user ? (
          <>
            <div className="mobile-user-info">
              <div className="avatar avatar-sm">
                {getInitials(user.username)}
              </div>
              <div>
                <div className="mobile-username">{user.username}</div>
                <div className="mobile-role">{getRoleLabel(user.role)}</div>
              </div>
            </div>
            <Link
              to="/create-post"
              className="mobile-nav-link mobile-create-btn"
              onClick={() => setMenuOpen(false)}
            >
              ✏️ {t.nav.createPost}
            </Link>
            <button onClick={handleLogout} className="mobile-nav-link mobile-logout">
              🚪 {t.nav.logout}
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="mobile-nav-link"
              onClick={() => setMenuOpen(false)}
            >
              🔑 {t.nav.login}
            </Link>
            <Link
              to="/register"
              className="mobile-nav-link mobile-register"
              onClick={() => setMenuOpen(false)}
            >
              📝 {t.nav.register}
            </Link>
          </>
        )}
      </div>

      {/* Overlay */}
      {menuOpen && (
        <div
          className="navbar-overlay"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}
    </nav>
  );
};

export default Navbar;
