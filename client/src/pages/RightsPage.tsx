import React from 'react';
import { Link } from 'react-router-dom';

const rights = [
  {
    id: 1,
    icon: '🏥',
    title: 'Право на безоплатну медичну допомогу',
    color: '#ef4444',
    bgColor: '#fee2e2',
    description:
      'Ветерани мають право на безоплатне медичне обслуговування у державних закладах охорони здоров\'я, включаючи спеціалізоване лікування, хірургічні операції та реабілітаційні заходи.',
    details: [
      'Безоплатне амбулаторне та стаціонарне лікування',
      'Безоплатне отримання ліків за рецептами лікаря',
      'Першочергове медичне обслуговування',
      'Безоплатна психіатрична допомога',
      'Лікування хронічних захворювань, отриманих під час служби',
    ],
    where: 'Зверніться до лікаря за місцем реєстрації з посвідченням ветерана',
  },
  {
    id: 2,
    icon: '💡',
    title: 'Право на пільги при оплаті комунальних послуг',
    color: '#f59e0b',
    bgColor: '#fef3c7',
    description:
      'Учасники бойових дій та інваліди війни мають право на знижку при оплаті комунальних послуг — газ, електрика, вода, опалення та квартирна плата.',
    details: [
      '50% знижка на оплату житлово-комунальних послуг',
      'Пільги поширюються на членів сім\'ї, що проживають разом',
      'Право на безоплатний телефонний зв\'язок',
      'Зниження ставки земельного податку',
      'Пільги на придбання твердого палива',
    ],
    where: 'Оформіть у місцевому центрі соціального захисту або на Дії',
  },
  {
    id: 3,
    icon: '🦾',
    title: 'Право на безоплатне протезування',
    color: '#8b5cf6',
    bgColor: '#f3e8ff',
    description:
      'Ветерани, які отримали поранення або інвалідність внаслідок бойових дій, мають право на безоплатне протезування, включаючи сучасні біонічні та електронні протези.',
    details: [
      'Безоплатне виготовлення та ремонт протезно-ортопедичних виробів',
      'Право на отримання сучасних біонічних протезів',
      'Безоплатні засоби пересування (крісла колісні)',
      'Слухові апарати та інші технічні засоби реабілітації',
      'Заміна протезів при їх зносі',
    ],
    where: 'Напишіть направлення у лікарні або через ВЛК',
  },
  {
    id: 4,
    icon: '🏠',
    title: 'Право на першочергове забезпечення житлом',
    color: '#10b981',
    bgColor: '#d1fae5',
    description:
      'Ветерани, які потребують покращення житлових умов, мають право на першочергове отримання житла від держави або на компенсацію вартості будівництва.',
    details: [
      'Першочергове отримання квартири або будинку',
      'Пільгові умови іпотечного кредитування',
      'Субсидії на будівництво або купівлю житла',
      'Отримання земельних ділянок для будівництва',
      'Безвідсоткові кредити на купівлю нерухомості',
    ],
    where: 'Стати на облік у місцевій раді або через Програму "єОселя"',
  },
  {
    id: 5,
    icon: '🌴',
    title: 'Право на додаткову відпустку',
    color: '#06b6d4',
    bgColor: '#cffafe',
    description:
      'Ветерани мають право на додаткову оплачувану відпустку щорічно, а також на безоплатне санаторно-курортне лікування за медичними показаннями.',
    details: [
      'Додаткова щорічна відпустка від 14 до 25 календарних днів',
      'Право на відпустку у зручний для ветерана час',
      'Безоплатне санаторно-курортне лікування',
      'Компенсація вартості санаторної путівки при відмові',
      'Додатковий відпочинок після реабілітаційного лікування',
    ],
    where: 'Оформіть у відділі кадрів вашого роботодавця з посвідченням ветерана',
  },
  {
    id: 6,
    icon: '📚',
    title: 'Право на безоплатне навчання',
    color: '#1a56db',
    bgColor: '#dbeafe',
    description:
      'Ветерани мають право на безоплатне отримання вищої та професійно-технічної освіти, а також на пільговий вступ до вищих навчальних закладів.',
    details: [
      'Пільговий вступ до університетів та коледжів',
      'Безоплатне навчання на державному замовленні',
      'Право на перекваліфікацію за рахунок держави',
      'Стипендія ветеранів для студентів',
      'Дистанційна форма навчання з урахуванням особливих потреб',
    ],
    where: 'Подайте документи з позначкою "ветеран" до приймальної комісії',
  },
  {
    id: 7,
    icon: '💼',
    title: 'Право на допомогу у працевлаштуванні',
    color: '#64748b',
    bgColor: '#f1f5f9',
    description:
      'Держава гарантує ветеранам допомогу у пошуку роботи, профорієнтацію та перекваліфікацію. Роботодавці, що приймають ветеранів, отримують пільги.',
    details: [
      'Безоплатна допомога служби зайнятості',
      'Профорієнтаційне консультування',
      'Безоплатні курси перекваліфікації',
      'Виплата допомоги по безробіттю в підвищеному розмірі',
      'Бронювання робочих місць для ветеранів',
    ],
    where: 'Зверніться до місцевого центру зайнятості або платформи "Ветеран на роботі"',
  },
  {
    id: 8,
    icon: '⚖️',
    title: 'Право на безоплатну правову допомогу',
    color: '#374151',
    bgColor: '#f9fafb',
    description:
      'Ветерани мають право на безоплатну первинну та вторинну правову допомогу від держави, включаючи юридичні консультації та представництво в суді.',
    details: [
      'Безоплатні юридичні консультації',
      'Представництво інтересів у суді',
      'Допомога у складанні документів та заяв',
      'Консультації щодо соціальних виплат та пільг',
      'Захист прав при незаконних діях роботодавця',
    ],
    where: 'Центри безоплатної правової допомоги (ЦБПД) у вашому місті',
  },
];

const RightsPage: React.FC = () => {
  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', background: '#f8fafc' }}>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 40%, #1a3a6e 100%)',
        padding: '4rem 0',
        marginBottom: '3rem',
      }}>
        <div className="container">
          <div style={{ maxWidth: '720px' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(245,158,11,0.15)',
              border: '1px solid rgba(245,158,11,0.3)',
              color: '#f59e0b',
              padding: '6px 16px',
              borderRadius: '9999px',
              fontSize: '0.875rem',
              fontWeight: '500',
              marginBottom: '1.25rem',
            }}>
              ⚖️ Права ветеранів
            </div>
            <h1 style={{
              fontSize: '2.25rem',
              fontWeight: '800',
              color: 'white',
              letterSpacing: '-0.01em',
              marginBottom: '1rem',
              lineHeight: '1.25',
            }}>
              Знайте свої права.<br />
              <span style={{ color: '#f59e0b' }}>Вони захищені законом.</span>
            </h1>
            <p style={{ fontSize: '1.125rem', color: '#94a3b8', lineHeight: '1.7', maxWidth: '600px' }}>
              Повний перелік прав, пільг та гарантій для ветеранів України.
              Кожне право підкріплене конкретними законами та інструкцією де його отримати.
            </p>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: '4rem' }}>
        {/* Quick Nav */}
        <div style={{
          background: 'white',
          borderRadius: '1rem',
          padding: '1.5rem',
          marginBottom: '2.5rem',
          boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
          border: '1px solid #e2e8f0',
        }}>
          <h3 style={{ fontSize: '0.875rem', fontWeight: '700', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem' }}>
            Перейти до розділу:
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {rights.map((right) => (
              <a
                key={right.id}
                href={`#right-${right.id}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 12px',
                  background: right.bgColor,
                  color: right.color,
                  borderRadius: '9999px',
                  fontSize: '0.8125rem',
                  fontWeight: '500',
                  textDecoration: 'none',
                  transition: 'opacity 0.15s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.8')}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
              >
                <span>{right.icon}</span>
                <span style={{ display: 'none' }}>{right.title.slice(0, 25)}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Rights Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.5rem' }}>
          {rights.map((right) => (
            <div
              key={right.id}
              id={`right-${right.id}`}
              style={{
                background: 'white',
                borderRadius: '1rem',
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                border: '1px solid #e2e8f0',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                transition: 'box-shadow 0.25s ease, transform 0.25s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0,0,0,0.1)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.1)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              {/* Color Bar */}
              <div style={{ height: '4px', background: right.color }}></div>

              {/* Header */}
              <div style={{ padding: '1.5rem 1.5rem 1rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '12px',
                  backgroundColor: right.bgColor,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.75rem',
                  flexShrink: 0,
                }}>
                  {right.icon}
                </div>
                <div>
                  <h3 style={{ fontSize: '1rem', fontWeight: '700', color: '#1e293b', lineHeight: '1.4' }}>
                    {right.title}
                  </h3>
                </div>
              </div>

              {/* Description */}
              <div style={{ padding: '0 1.5rem' }}>
                <p style={{ fontSize: '0.875rem', color: '#475569', lineHeight: '1.6' }}>
                  {right.description}
                </p>
              </div>

              {/* Details */}
              <div style={{ padding: '1rem 1.5rem' }}>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {right.details.map((detail, idx) => (
                    <li key={idx} style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '8px',
                      fontSize: '0.8125rem',
                      color: '#334155',
                    }}>
                      <span style={{ color: right.color, fontWeight: '700', flexShrink: 0 }}>✓</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Where to get */}
              <div style={{
                marginTop: 'auto',
                padding: '1rem 1.5rem',
                background: right.bgColor,
                borderTop: '1px solid #e2e8f0',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '8px',
              }}>
                <span style={{ fontSize: '1rem', flexShrink: 0 }}>📍</span>
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: '700', color: right.color, marginBottom: '2px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Де оформити
                  </div>
                  <div style={{ fontSize: '0.8125rem', color: '#374151' }}>
                    {right.where}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Important Notice */}
        <div style={{
          marginTop: '3rem',
          background: 'linear-gradient(135deg, #fef3c7, #fffbeb)',
          border: '1px solid #fcd34d',
          borderRadius: '1rem',
          padding: '2rem',
          display: 'flex',
          gap: '1rem',
          alignItems: 'flex-start',
        }}>
          <span style={{ fontSize: '2rem', flexShrink: 0 }}>⚠️</span>
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: '700', color: '#92400e', marginBottom: '8px' }}>
              Важливо знати
            </h4>
            <p style={{ fontSize: '0.875rem', color: '#78350f', lineHeight: '1.7' }}>
              Для реалізації більшості прав необхідно мати <strong>посвідчення ветерана</strong> встановленого зразка.
              Якщо у вас виникають труднощі з оформленням документів або відмовляють у наданні пільг —
              зверніться до розділу <Link to="/?category=legal" style={{ color: '#92400e', fontWeight: '600' }}>«Правова допомога»</Link> на нашому форумі
              або до <strong>Безоплатної правової допомоги</strong> за номером{' '}
              <a href="tel:0800213103" style={{ color: '#92400e', fontWeight: '700' }}>0 800 213 103</a>.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2.5rem', flexWrap: 'wrap' }}>
          <Link to="/laws" className="btn btn-primary btn-lg">Закони України →</Link>
          <Link to="/?category=benefits" className="btn btn-outline btn-lg">Соціальні виплати на форумі</Link>
        </div>
      </div>
    </div>
  );
};

export default RightsPage;
