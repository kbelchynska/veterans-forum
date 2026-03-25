import React from 'react';
import { Link } from 'react-router-dom';
import './InfoPage.css';

const InfoPage: React.FC = () => {
  return (
    <div className="info-page">
      <div className="info-hero">
        <div className="container">
          <div className="info-hero-content">
            <div className="info-badge">ℹ️ Правила форуму</div>
            <h1 className="info-hero-title">Правила та норми поведінки</h1>
            <p className="info-hero-subtitle">
              Наш форум — безпечний простір для ветеранів та їх близьких.
              Дотримання цих правил гарантує комфортне спілкування для всіх.
            </p>
          </div>
        </div>
      </div>

      <div className="container info-container">
        {/* Main Rules */}
        <section className="info-section">
          <h2 className="info-section-title">Основні правила</h2>
          <div className="rules-grid">
            <div className="rule-card">
              <div className="rule-number">01</div>
              <div className="rule-icon">🤝</div>
              <h3 className="rule-title">Поважайте один одного</h3>
              <p className="rule-text">
                Ставтеся до кожного учасника форуму з повагою та розумінням.
                Будь-які образи, приниження чи дискримінація суворо заборонені.
                Пам'ятайте, що за кожним акаунтом стоїть жива людина зі своїм
                досвідом та болем.
              </p>
            </div>

            <div className="rule-card">
              <div className="rule-number">02</div>
              <div className="rule-icon">🚫</div>
              <h3 className="rule-title">Не розповсюджуйте дезінформацію</h3>
              <p className="rule-text">
                Публікуйте лише перевірену інформацію. Якщо ви не впевнені
                у достовірності даних — позначте це в своєму дописі.
                Дезінформація може нашкодити людям, які шукають реальну допомогу.
              </p>
            </div>

            <div className="rule-card">
              <div className="rule-number">03</div>
              <div className="rule-icon">🌱</div>
              <h3 className="rule-title">Допомагайте новачкам</h3>
              <p className="rule-text">
                Якщо ви вже маєте досвід у вирішенні певних питань — поділіться ним
                з іншими. Кожен колись приходить на форум вперше. Ваша підтримка
                та знання можуть суттєво змінити чиєсь життя.
              </p>
            </div>

            <div className="rule-card">
              <div className="rule-number">04</div>
              <div className="rule-icon">📌</div>
              <h3 className="rule-title">Дотримуйтесь тематики розділів</h3>
              <p className="rule-text">
                Розміщуйте публікації у відповідних категоріях. Це допомагає
                іншим користувачам швидше знайти потрібну інформацію та отримати
                кваліфіковану відповідь від тих, хто розбирається у конкретній темі.
              </p>
            </div>

            <div className="rule-card">
              <div className="rule-number">05</div>
              <div className="rule-icon">🔒</div>
              <h3 className="rule-title">Захищайте особисту інформацію</h3>
              <p className="rule-text">
                Не публікуйте особисті дані — ні свої, ні чужі. Це включає
                номери телефонів, адреси, документи та іншу чутливу інформацію.
                Ваша безпека — наш пріоритет.
              </p>
            </div>

            <div className="rule-card">
              <div className="rule-number">06</div>
              <div className="rule-icon">🎯</div>
              <h3 className="rule-title">Пишіть по суті</h3>
              <p className="rule-text">
                Формулюйте питання чітко та конкретно. Надавайте достатньо
                контексту для отримання корисної відповіді. Уникайте дублювання
                питань — спочатку скористайтеся пошуком.
              </p>
            </div>
          </div>
        </section>

        {/* Prohibited Content */}
        <section className="info-section">
          <h2 className="info-section-title">Що заборонено на форумі</h2>
          <div className="prohibited-list">
            <div className="prohibited-item">
              <span className="prohibited-icon">❌</span>
              <div>
                <strong>Образливий контент</strong> — образи, погрози, булінг, мова ненависті
              </div>
            </div>
            <div className="prohibited-item">
              <span className="prohibited-icon">❌</span>
              <div>
                <strong>Спам та реклама</strong> — комерційна реклама, масові повідомлення
              </div>
            </div>
            <div className="prohibited-item">
              <span className="prohibited-icon">❌</span>
              <div>
                <strong>Дезінформація</strong> — свідоме поширення неправдивої інформації
              </div>
            </div>
            <div className="prohibited-item">
              <span className="prohibited-icon">❌</span>
              <div>
                <strong>Провокації та конфліктні теми</strong> — контент, що спрямований на роз'єднання
              </div>
            </div>
            <div className="prohibited-item">
              <span className="prohibited-icon">❌</span>
              <div>
                <strong>Порушення авторських прав</strong> — публікація захищених матеріалів без дозволу
              </div>
            </div>
            <div className="prohibited-item">
              <span className="prohibited-icon">❌</span>
              <div>
                <strong>Особисті дані</strong> — розголошення персональної інформації інших людей
              </div>
            </div>
          </div>
        </section>

        {/* Moderation */}
        <section className="info-section">
          <h2 className="info-section-title">Модерація</h2>
          <div className="moderation-card">
            <div className="moderation-icon">🛡️</div>
            <div className="moderation-content">
              <p>
                Адміністратори форуму слідкують за дотриманням правил та мають право:
              </p>
              <ul className="moderation-list">
                <li>Видаляти публікації, що порушують правила</li>
                <li>Тимчасово або постійно блокувати порушників</li>
                <li>Переміщувати теми до відповідних категорій</li>
                <li>Редагувати заголовки для покращення навігації</li>
              </ul>
              <p className="moderation-note">
                Якщо ви побачили порушення правил — будь ласка, повідомте адміністрацію.
              </p>
            </div>
          </div>
        </section>

        {/* Emergency */}
        <section className="info-section">
          <div className="emergency-card">
            <div className="emergency-content">
              <h3>🆘 Потрібна термінова допомога?</h3>
              <p>
                Форум не є службою екстреної допомоги. Якщо вам або комусь
                потрібна негайна допомога — зверніться за номерами:
              </p>
              <div className="emergency-contacts">
                <a href="tel:1595" className="emergency-contact">
                  <span>📞</span>
                  <div>
                    <strong>1595</strong>
                    <span>Гаряча лінія ветеранів</span>
                  </div>
                </a>
                <a href="tel:0800213160" className="emergency-contact">
                  <span>🧠</span>
                  <div>
                    <strong>0 800 213 160</strong>
                    <span>Психологічна підтримка</span>
                  </div>
                </a>
                <a href="tel:112" className="emergency-contact">
                  <span>🚨</span>
                  <div>
                    <strong>112</strong>
                    <span>Служби екстреної допомоги</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="info-footer-actions">
          <Link to="/" className="btn btn-primary btn-lg">
            Перейти до форуму
          </Link>
          <Link to="/register" className="btn btn-outline btn-lg">
            Зареєструватися
          </Link>
        </div>
      </div>
    </div>
  );
};

export default InfoPage;
