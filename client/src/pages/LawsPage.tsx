import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const laws = [
  {
    id: 1,
    number: 'Закон України № 3551-XII',
    title: 'Про статус ветеранів війни, гарантії їх соціального захисту',
    date: '22 жовтня 1993 р.',
    icon: '📜',
    color: '#1a56db',
    summary:
      'Базовий закон, що визначає поняття ветерана війни та встановлює систему пільг і гарантій для учасників бойових дій, інвалідів війни та членів їх сімей.',
    articles: [
      {
        number: 'Стаття 7',
        title: 'Статус учасника бойових дій',
        text: 'Учасниками бойових дій визнаються військовослужбовці, які брали участь у захисті Вітчизни або в інших бойових операціях на території інших держав. Їм надається посвідчення встановленого зразка.',
      },
      {
        number: 'Стаття 12',
        title: 'Пільги щодо оподаткування',
        text: 'Учасники бойових дій звільняються від сплати земельного податку та звільняються від плати за землю в частині земельних ділянок, на яких розташовані їх будинки.',
      },
      {
        number: 'Стаття 14',
        title: 'Пільги на транспорт',
        text: 'Інваліди I та II груп внаслідок участі в бойових діях мають право на безоплатний проїзд у міському транспорті загального користування.',
      },
      {
        number: 'Стаття 15',
        title: 'Медичне обслуговування',
        text: 'Інваліди війни мають право на безоплатну медичну допомогу у державних закладах охорони здоров\'я, включаючи першочергове обслуговування та безкоштовні ліки.',
      },
    ],
  },
  {
    id: 2,
    number: 'Закон України № 2598-IX',
    title: 'Про соціальний і правовий захист осіб, звільнених з військової служби',
    date: ''
    + '2022 р.',
    icon: '⚖️',
    color: '#10b981',
    summary:
      'Закон встановлює систему соціального і правового захисту військовослужбовців, звільнених з військової служби у зв\'язку із захистом України, та членів їх сімей.',
    articles: [
      {
        number: 'Стаття 6',
        title: 'Одноразова грошова допомога',
        text: 'Військовослужбовцям, звільненим з військової служби за станом здоров\'я у зв\'язку з пораненням, контузією або каліцтвом, виплачується одноразова грошова допомога.',
      },
      {
        number: 'Стаття 9',
        title: 'Забезпечення житлом',
        text: 'Особи, звільнені з військової служби, перебувають на квартирному обліку і мають право на першочергове отримання житла від держави.',
      },
      {
        number: 'Стаття 11',
        title: 'Пенсійне забезпечення',
        text: 'Пенсії ветеранам призначаються із урахуванням їх бойового досвіду та отриманих поранень, з підвищеним коефіцієнтом нарахування.',
      },
      {
        number: 'Стаття 13',
        title: 'Безоплатна правова допомога',
        text: 'Ветерани мають право на безоплатну вторинну правову допомогу в обсязі, передбаченому Законом України «Про безоплатну правову допомогу».',
      },
    ],
  },
  {
    id: 3,
    number: 'Закон України № 1437-IX',
    title: 'Про реабілітацію у сфері охорони здоров\'я',
    date: '3 лютого 2021 р.',
    icon: '🏥',
    color: '#f59e0b',
    summary:
      'Закон регулює правові, організаційні та фінансові основи надання реабілітаційних послуг особам з інвалідністю, зокрема ветеранам, та встановлює права пацієнтів.',
    articles: [
      {
        number: 'Стаття 4',
        title: 'Право на реабілітацію',
        text: 'Кожна особа, яка внаслідок хвороби або травми набула інвалідність, має право на комплексну медичну реабілітацію за рахунок коштів державного бюджету.',
      },
      {
        number: 'Стаття 17',
        title: 'Фізична реабілітація',
        text: 'Ветерани мають право на безоплатне протезування та ортезування, включаючи сучасні біонічні протези, в рамках програм технічних засобів реабілітації.',
      },
      {
        number: 'Стаття 22',
        title: 'Психологічна реабілітація',
        text: 'Особам, які постраждали від бойових дій, надається психологічна реабілітація, включаючи лікування ПТСР та психосоціальну підтримку.',
      },
      {
        number: 'Стаття 28',
        title: 'Санаторно-курортне лікування',
        text: 'Інваліди внаслідок бойових дій мають право на щорічне безоплатне санаторно-курортне лікування за медичними показаннями.',
      },
    ],
  },
  {
    id: 4,
    number: 'Закон України № 2881-IX',
    title: 'Про ветеранів',
    date: '2023 р.',
    icon: '🎖️',
    color: '#8b5cf6',
    summary:
      'Сучасний базовий закон, що визначає правовий статус ветеранів, встановлює основи державної ветеранської політики та систему заходів державної підтримки.',
    articles: [
      {
        number: 'Стаття 5',
        title: 'Визначення ветерана',
        text: 'Ветераном є фізична особа, яка проходила військову службу або виконувала завдання в умовах бойових дій та захищала суверенітет і територіальну цілісність України.',
      },
      {
        number: 'Стаття 8',
        title: 'Соціальна адаптація',
        text: 'Держава забезпечує комплекс заходів з соціальної адаптації ветеранів: психологічна підтримка, освітні програми, допомога у працевлаштуванні.',
      },
      {
        number: 'Стаття 15',
        title: 'Ветеранський фонд',
        text: 'Для фінансування програм підтримки ветеранів створюється спеціальний фонд, кошти якого спрямовуються на реалізацію ветеранської політики.',
      },
      {
        number: 'Стаття 19',
        title: 'Компенсації та виплати',
        text: 'Ветерани мають право на щомісячну грошову допомогу від держави, розмір якої визначається залежно від категорії та ступеня участі у бойових діях.',
      },
    ],
  },
];

const LawsPage: React.FC = () => {
  const [openLaw, setOpenLaw] = useState<number | null>(null);

  const toggleLaw = (id: number) => {
    setOpenLaw(openLaw === id ? null : id);
  };

  return (
    <div className="laws-page">
      {/* Hero */}
      <div className="laws-hero" style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 40%, #1a3a6e 100%)',
        padding: '4rem 0',
        marginBottom: '3rem',
      }}>
        <div className="container">
          <div style={{ maxWidth: '700px' }}>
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
              📋 Законодавство
            </div>
            <h1 style={{
              fontSize: '2.25rem',
              fontWeight: '800',
              color: 'white',
              letterSpacing: '-0.01em',
              marginBottom: '1rem',
            }}>
              Законодавство України<br />
              <span style={{ color: '#f59e0b' }}>про ветеранів</span>
            </h1>
            <p style={{ fontSize: '1.125rem', color: '#94a3b8', lineHeight: '1.7' }}>
              Основні нормативно-правові акти, що регулюють права та соціальний захист
              ветеранів України. Знайте свої права.
            </p>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: '4rem' }}>
        {/* Law Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {laws.map((law) => (
            <div
              key={law.id}
              style={{
                background: 'white',
                borderRadius: '1rem',
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                border: '1px solid #e2e8f0',
                overflow: 'hidden',
                transition: 'box-shadow 0.25s ease',
              }}
            >
              {/* Law Header */}
              <button
                onClick={() => toggleLaw(law.id)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '1.25rem',
                  padding: '1.5rem',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                  borderBottom: openLaw === law.id ? '1px solid #e2e8f0' : 'none',
                  transition: 'background-color 0.15s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f8fafc')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
              >
                <div style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '12px',
                  backgroundColor: `${law.color}15`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.75rem',
                  flexShrink: 0,
                }}>
                  {law.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: '600', color: law.color, marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {law.number} {law.date && `• ${law.date}`}
                  </div>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: '700', color: '#1e293b', lineHeight: '1.4', marginBottom: '8px' }}>
                    {law.title}
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: '1.6' }}>
                    {law.summary}
                  </p>
                </div>
                <div style={{
                  fontSize: '1.5rem',
                  color: '#94a3b8',
                  transform: openLaw === law.id ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.25s ease',
                  flexShrink: 0,
                  lineHeight: 1,
                }}>
                  ▾
                </div>
              </button>

              {/* Articles */}
              {openLaw === law.id && (
                <div style={{ padding: '1.5rem' }}>
                  <h4 style={{ fontSize: '0.875rem', fontWeight: '700', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem' }}>
                    Ключові статті
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
                    {law.articles.map((article, idx) => (
                      <div
                        key={idx}
                        style={{
                          background: '#f8fafc',
                          borderRadius: '0.75rem',
                          padding: '1.25rem',
                          borderLeft: `3px solid ${law.color}`,
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                          <span style={{
                            fontSize: '0.75rem',
                            fontWeight: '700',
                            color: law.color,
                            background: `${law.color}15`,
                            padding: '2px 8px',
                            borderRadius: '9999px',
                          }}>
                            {article.number}
                          </span>
                        </div>
                        <h5 style={{ fontSize: '0.9375rem', fontWeight: '600', color: '#1e293b', marginBottom: '8px' }}>
                          {article.title}
                        </h5>
                        <p style={{ fontSize: '0.875rem', color: '#475569', lineHeight: '1.6' }}>
                          {article.text}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop: '1.25rem', padding: '1rem', background: '#eff6ff', borderRadius: '0.75rem', border: '1px solid #bfdbfe' }}>
                    <p style={{ fontSize: '0.875rem', color: '#1e40af' }}>
                      💡 <strong>Зверніть увагу:</strong> Для отримання пільг за цим законом необхідно пред'явити відповідне посвідчення.
                      Зверніться до місцевого відділу соціального захисту або скористайтеся розділом{' '}
                      <Link to="/?category=legal" style={{ color: '#1a56db', fontWeight: '600' }}>Правова допомога</Link>.
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Resources */}
        <div style={{
          marginTop: '3rem',
          background: 'linear-gradient(135deg, #1e293b, #1a3a6e)',
          borderRadius: '1.5rem',
          padding: '2.5rem',
          color: 'white',
        }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem' }}>
            🔍 Офіційні джерела законодавства
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
            {[
              { url: 'https://zakon.rada.gov.ua', label: 'Верховна Рада України', desc: 'Офіційний портал законодавства' },
              { url: 'https://mva.gov.ua', label: 'Мінветеранів', desc: 'Міністерство у справах ветеранів' },
              { url: 'https://veterans.gov.ua', label: 'Портал ветеранів', desc: 'Державний портал послуг для ветеранів' },
            ].map((res) => (
              <a
                key={res.url}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'block',
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '0.75rem',
                  padding: '1rem',
                  textDecoration: 'none',
                  transition: 'background 0.15s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.18)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
              >
                <div style={{ fontWeight: '600', color: 'white', marginBottom: '4px' }}>{res.label}</div>
                <div style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>{res.desc}</div>
              </a>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2.5rem', flexWrap: 'wrap' }}>
          <Link to="/rights" className="btn btn-primary btn-lg">Права ветеранів →</Link>
          <Link to="/?category=legal" className="btn btn-outline btn-lg">Правова допомога на форумі</Link>
        </div>
      </div>
    </div>
  );
};

export default LawsPage;
