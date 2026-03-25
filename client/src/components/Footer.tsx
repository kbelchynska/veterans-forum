import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import './Footer.css';

const Footer: React.FC = () => {
  const { t } = useLanguage();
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
              {t.footer.motto}
            </p>
            <div className="footer-motto">
              <span>🌻</span>
              <em>Слава Україні! Героям слава!</em>
            </div>
          </div>

          {/* Navigation */}
          <div className="footer-section">
            <h4 className="footer-section-title">{t.footer.navigation}</h4>
            <ul className="footer-links">
              <li><Link to="/">{t.nav.forum}</Link></li>
              <li><Link to="/rights">{t.footer.rights}</Link></li>
              <li><Link to="/laws">{t.footer.laws}</Link></li>
              <li><Link to="/info">{t.footer.rules}</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="footer-section">
            <h4 className="footer-section-title">{t.footer.categories}</h4>
            <ul className="footer-links">
              <li><Link to="/?category=general">💬 {t.footer.generalQuestions}</Link></li>
              <li><Link to="/?category=legal">⚖️ {t.footer.legalHelp}</Link></li>
              <li><Link to="/?category=medical">🏥 {t.footer.medicalRehab}</Link></li>
              <li><Link to="/?category=benefits">💰 {t.footer.socialPayments}</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div className="footer-section">
            <h4 className="footer-section-title">{t.footer.resources}</h4>
            <ul className="footer-links">
              <li>
                <a href="https://mva.gov.ua" target="_blank" rel="noopener noreferrer">
                  {t.footer.ministry}
                </a>
              </li>
              <li>
                <a href="https://veterans.ua" target="_blank" rel="noopener noreferrer">
                  Ветеран Хаб
                </a>
              </li>
              <li>
                <a href="https://zakon.rada.gov.ua" target="_blank" rel="noopener noreferrer">
                  {t.footer.laws}
                </a>
              </li>
              <li>
                <a href="tel:1595">
                  📞 {t.footer.hotline}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{t.footer.copyright.replace('{year}', currentYear.toString())}</p>
          <p className="footer-bottom-note">
            Зроблено з ❤️ для тих, хто захищав та захищає Україну
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
