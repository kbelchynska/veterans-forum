import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span>🇺🇦</span>
              <span className="footer-logo-text">Форум Ветеранів</span>
            </Link>
            <p className="footer-desc">
              Спільнота підтримки та обміну досвідом для ветеранів України.
              Разом ми сильніші.
            </p>
            <div className="footer-motto">
              <span>🌻</span>
              <em>Слава Україні! Героям слава!</em>
            </div>
          </div>

          {/* Navigation */}
          <div className="footer-section">
            <h4 className="footer-section-title">Навігація</h4>
            <ul className="footer-links">
              <li><Link to="/">Головна</Link></li>
              <li><Link to="/rights">Права ветеранів</Link></li>
              <li><Link to="/laws">Законодавство</Link></li>
              <li><Link to="/info">Правила форуму</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="footer-section">
            <h4 className="footer-section-title">Категорії</h4>
            <ul className="footer-links">
              <li><Link to="/?category=general">💬 Загальні питання</Link></li>
              <li><Link to="/?category=legal">⚖️ Правова допомога</Link></li>
              <li><Link to="/?category=medical">🏥 Медична реабілітація</Link></li>
              <li><Link to="/?category=psychology">🧠 Психологічна підтримка</Link></li>
              <li><Link to="/?category=benefits">💰 Соціальні виплати</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div className="footer-section">
            <h4 className="footer-section-title">Корисні ресурси</h4>
            <ul className="footer-links">
              <li>
                <a href="https://mva.gov.ua" target="_blank" rel="noopener noreferrer">
                  Міністерство у справах ветеранів
                </a>
              </li>
              <li>
                <a href="https://veterans.ua" target="_blank" rel="noopener noreferrer">
                  Ветеран Хаб
                </a>
              </li>
              <li>
                <a href="https://zakon.rada.gov.ua" target="_blank" rel="noopener noreferrer">
                  Законодавство України
                </a>
              </li>
              <li>
                <a href="tel:1595">
                  📞 Гаряча лінія: 1595
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Форум Ветеранів України. Усі права захищено.</p>
          <p className="footer-bottom-note">
            Зроблено з ❤️ для тих, хто захищав та захищає Україну
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
