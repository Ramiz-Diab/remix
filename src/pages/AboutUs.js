import { useLanguage } from '../contexts/LanguageContext';
import './AboutUs.css';

function AboutUs() {
  const { t } = useLanguage();
  return (
    <div className="page">
      <section className="wrap about-lead">
        <h1>{t.about.title}</h1>
        <div>
          <h2>{t.about.heading}</h2>
          <p className="about-statement">{t.about.lead}</p>
          <p>{t.about.mission}</p>
        </div>
      </section>

      <section className="wrap">
        <div className="about-goals">
          <h2>{t.about.goals}</h2>
          <ul>
            {t.about.goalList.map((goal) => <li key={goal}>{goal}</li>)}
          </ul>
        </div>
      </section>

      <section className="wrap about-team">
        <h2>{t.about.team}</h2>
        <p>{t.about.teamText}</p>
      </section>
    </div>
  );
}

export default AboutUs;
