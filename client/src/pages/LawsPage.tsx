import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const LAWS_UK = [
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
        text: "Інваліди війни мають право на безоплатну медичну допомогу у державних закладах охорони здоров'я, включаючи першочергове обслуговування та безкоштовні ліки.",
      },
    ],
  },
  {
    id: 2,
    number: 'Закон України № 2598-IX',
    title: 'Про соціальний і правовий захист осіб, звільнених з військової служби',
    date: '2022 р.',
    icon: '⚖️',
    color: '#10b981',
    summary:
      "Закон встановлює систему соціального і правового захисту військовослужбовців, звільнених з військової служби у зв'язку із захистом України, та членів їх сімей.",
    articles: [
      {
        number: 'Стаття 6',
        title: 'Одноразова грошова допомога',
        text: "Військовослужбовцям, звільненим з військової служби за станом здоров'я у зв'язку з пораненням, контузією або каліцтвом, виплачується одноразова грошова допомога.",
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
    title: "Про реабілітацію у сфері охорони здоров'я",
    date: '3 лютого 2021 р.',
    icon: '🏥',
    color: '#f59e0b',
    summary:
      "Закон регулює правові, організаційні та фінансові основи надання реабілітаційних послуг особам з інвалідністю, зокрема ветеранам, та встановлює права пацієнтів.",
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
      "Сучасний базовий закон, що визначає правовий статус ветеранів, встановлює основи державної ветеранської політики та систему заходів державної підтримки.",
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

const LAWS_EN = [
  {
    id: 1,
    number: 'Law of Ukraine No. 3551-XII',
    title: 'On the Status of War Veterans, Guarantees of Their Social Protection',
    date: 'October 22, 1993',
    icon: '📜',
    color: '#1a56db',
    summary:
      'The basic law defining the concept of a war veteran and establishing a system of benefits and guarantees for combat participants, war invalids, and their family members.',
    articles: [
      {
        number: 'Article 7',
        title: 'Status of Combat Participant',
        text: 'Combat participants are recognized as military personnel who participated in the defense of the Fatherland or in other combat operations on the territory of other states. They are issued an identification document of the established form.',
      },
      {
        number: 'Article 12',
        title: 'Tax Benefits',
        text: 'Combat participants are exempt from paying land tax and are exempt from land charges for plots on which their homes are located.',
      },
      {
        number: 'Article 14',
        title: 'Transport Benefits',
        text: 'Invalids of groups I and II as a result of combat participation are entitled to free travel on public urban transport.',
      },
      {
        number: 'Article 15',
        title: 'Medical Care',
        text: 'War invalids are entitled to free medical care in state healthcare institutions, including priority service and free medicines.',
      },
    ],
  },
  {
    id: 2,
    number: 'Law of Ukraine No. 2598-IX',
    title: 'On Social and Legal Protection of Persons Discharged from Military Service',
    date: '2022',
    icon: '⚖️',
    color: '#10b981',
    summary:
      'The law establishes a system of social and legal protection for military personnel discharged from military service in connection with the defense of Ukraine and their family members.',
    articles: [
      {
        number: 'Article 6',
        title: 'One-time Cash Assistance',
        text: 'Military personnel discharged from military service due to health reasons related to wounds, concussions, or injury are paid a one-time cash benefit.',
      },
      {
        number: 'Article 9',
        title: 'Housing Provision',
        text: 'Persons discharged from military service are on the housing register and are entitled to priority receipt of housing from the state.',
      },
      {
        number: 'Article 11',
        title: 'Pension Provision',
        text: 'Pensions for veterans are assigned taking into account their combat experience and wounds received, with an increased accrual coefficient.',
      },
      {
        number: 'Article 13',
        title: 'Free Legal Aid',
        text: 'Veterans are entitled to free secondary legal aid in the scope provided by the Law of Ukraine "On Free Legal Aid".',
      },
    ],
  },
  {
    id: 3,
    number: 'Law of Ukraine No. 1437-IX',
    title: 'On Rehabilitation in Health Care',
    date: 'February 3, 2021',
    icon: '🏥',
    color: '#f59e0b',
    summary:
      'The law regulates the legal, organizational, and financial foundations of rehabilitation services for persons with disabilities, including veterans, and establishes patient rights.',
    articles: [
      {
        number: 'Article 4',
        title: 'Right to Rehabilitation',
        text: 'Every person who has acquired a disability due to illness or injury has the right to comprehensive medical rehabilitation at the expense of the state budget.',
      },
      {
        number: 'Article 17',
        title: 'Physical Rehabilitation',
        text: 'Veterans are entitled to free prosthetics and orthotics, including modern bionic prostheses, under rehabilitation technical means programs.',
      },
      {
        number: 'Article 22',
        title: 'Psychological Rehabilitation',
        text: 'Persons affected by combat operations are provided with psychological rehabilitation, including PTSD treatment and psychosocial support.',
      },
      {
        number: 'Article 28',
        title: 'Sanatorium Treatment',
        text: 'Invalids as a result of combat operations are entitled to annual free sanatorium treatment based on medical indications.',
      },
    ],
  },
  {
    id: 4,
    number: 'Law of Ukraine No. 2881-IX',
    title: 'On Veterans',
    date: '2023',
    icon: '🎖️',
    color: '#8b5cf6',
    summary:
      'The modern basic law defining the legal status of veterans, establishing the foundations of state veteran policy and a system of state support measures.',
    articles: [
      {
        number: 'Article 5',
        title: 'Definition of Veteran',
        text: 'A veteran is a natural person who served in the military or performed tasks in combat conditions and defended the sovereignty and territorial integrity of Ukraine.',
      },
      {
        number: 'Article 8',
        title: 'Social Adaptation',
        text: 'The state provides a set of social adaptation measures for veterans: psychological support, educational programs, and employment assistance.',
      },
      {
        number: 'Article 15',
        title: 'Veterans Fund',
        text: 'A special fund is created to finance veteran support programs, whose resources are directed toward implementing veteran policy.',
      },
      {
        number: 'Article 19',
        title: 'Compensation and Payments',
        text: 'Veterans are entitled to monthly cash assistance from the state, the amount of which is determined based on category and degree of combat participation.',
      },
    ],
  },
];

const LawsPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [openLaw, setOpenLaw] = useState<number | null>(null);

  const laws = language === 'uk' ? LAWS_UK : LAWS_EN;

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
              📋 {t.nav.laws}
            </div>
            <h1 style={{
              fontSize: '2.25rem',
              fontWeight: '800',
              color: 'white',
              letterSpacing: '-0.01em',
              marginBottom: '1rem',
            }}>
              {t.laws.hero.title}
            </h1>
            <p style={{ fontSize: '1.125rem', color: '#94a3b8', lineHeight: '1.7' }}>
              {t.laws.hero.subtitle}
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
                    {t.laws.articles}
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
                      💡 <strong>{t.laws.note}</strong>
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
            🔍 {t.footer.resources}
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
            {[
              { url: 'https://zakon.rada.gov.ua', label: language === 'uk' ? 'Верховна Рада України' : 'Verkhovna Rada of Ukraine', desc: language === 'uk' ? 'Офіційний портал законодавства' : 'Official legislation portal' },
              { url: 'https://mva.gov.ua', label: language === 'uk' ? 'Мінветеранів' : 'Ministry of Veterans Affairs', desc: language === 'uk' ? 'Міністерство у справах ветеранів' : 'Ministry of Veterans Affairs of Ukraine' },
              { url: 'https://veterans.gov.ua', label: language === 'uk' ? 'Портал ветеранів' : 'Veterans Portal', desc: language === 'uk' ? 'Державний портал послуг для ветеранів' : 'State services portal for veterans' },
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
          <Link to="/rights" className="btn btn-primary btn-lg">{t.laws.toRights}</Link>
          <Link to="/?category=legal" className="btn btn-outline btn-lg">{t.footer.legalHelp}</Link>
        </div>
      </div>
    </div>
  );
};

export default LawsPage;
