import { useLanguage } from '../contexts/LanguageContext';
import './AboutUs.css';

function AboutUs() {
  const { t } = useLanguage();
  return (
    <div className="wrap page">
      <div className="page-intro"><h1>{t.about.title}</h1></div>

      <div className="about">
        <section>
          <h2>{t.about.heading}</h2>
          <div>
            <p className="about-statement">{t.about.lead}</p>
            <p>{t.about.mission}</p>
          </div>
        </section>

        <section>
          <h2>{t.about.goals}</h2>
          <ul>
            {t.about.goalList.map((goal) => <li key={goal}>{goal}</li>)}
          </ul>
        </section>

        <section>
          <h2>{t.about.team}</h2>
          <p>{t.about.teamText}</p>
        </section>
      </div>
    </div>
  );
}

export default AboutUs;
