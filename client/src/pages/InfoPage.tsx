import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import './InfoPage.css';

const InfoPage: React.FC = () => {
  const { t } = useLanguage();

  const rules = [
    { number: '01', icon: '🤝', key: 'r1' as const },
    { number: '02', icon: '🚫', key: 'r2' as const },
    { number: '03', icon: '🌱', key: 'r3' as const },
    { number: '04', icon: '📌', key: 'r4' as const },
    { number: '05', icon: '🔒', key: 'r5' as const },
    { number: '06', icon: '🎯', key: 'r6' as const },
  ];

  return (
    <div className="info-page">
      <div className="info-hero">
        <div className="container">
          <div className="info-hero-content">
            <div className="info-badge">ℹ️ {t.info.hero.title}</div>
            <h1 className="info-hero-title">{t.info.hero.title}</h1>
            <p className="info-hero-subtitle">
              {t.info.hero.subtitle}
            </p>
          </div>
        </div>
      </div>

      <div className="container info-container">
        {/* Main Rules */}
        <section className="info-section">
          <h2 className="info-section-title">{t.info.rules.title}</h2>
          <div className="rules-grid">
            {rules.map((rule) => (
              <div className="rule-card" key={rule.key}>
                <div className="rule-number">{rule.number}</div>
                <div className="rule-icon">{rule.icon}</div>
                <h3 className="rule-title">{t.info.rules[rule.key].title}</h3>
                <p className="rule-text">
                  {t.info.rules[rule.key].desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Prohibited Content */}
        <section className="info-section">
          <h2 className="info-section-title">{t.info.prohibited.title}</h2>
          <div className="prohibited-list">
            {t.info.prohibited.items.map((item, idx) => (
              <div className="prohibited-item" key={idx}>
                <span className="prohibited-icon">❌</span>
                <div>{item}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Moderation */}
        <section className="info-section">
          <h2 className="info-section-title">{t.info.moderation.title}</h2>
          <div className="moderation-card">
            <div className="moderation-icon">🛡️</div>
            <div className="moderation-content">
              <p>
                {t.info.moderation.desc}
              </p>
            </div>
          </div>
        </section>

        {/* Emergency */}
        <section className="info-section">
          <div className="emergency-card">
            <div className="emergency-content">
              <h3>🆘 {t.info.emergency.title}</h3>
              <div className="emergency-contacts">
                <a href="tel:1595" className="emergency-contact">
                  <span>📞</span>
                  <div>
                    <strong>1595</strong>
                    <span>{t.info.emergency.hotline}</span>
                  </div>
                </a>
                <a href="tel:0800213160" className="emergency-contact">
                  <span>🧠</span>
                  <div>
                    <strong>0 800 213 160</strong>
                    <span>{t.info.emergency.legal}</span>
                  </div>
                </a>
                <a href="tel:112" className="emergency-contact">
                  <span>🚨</span>
                  <div>
                    <strong>112</strong>
                    <span>{t.info.emergency.emergency}</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="info-footer-actions">
          <Link to="/" className="btn btn-primary btn-lg">
            {t.nav.forum}
          </Link>
          <Link to="/register" className="btn btn-outline btn-lg">
            {t.nav.register}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default InfoPage;
