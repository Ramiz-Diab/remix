import { useLanguage } from '../contexts/LanguageContext';
import './AboutUs.css';

const REPO = 'https://github.com/Ramiz-Diab/remix';
const GITHUB = 'https://github.com/Ramiz-Diab';

function Project() {
  const { t } = useLanguage();
  return (
    <div className="wrap page">
      <div className="page-intro">
        <h1>{t.project.title}</h1>
        <p>{t.project.lead}</p>
      </div>

      <div className="about">
        <section>
          <h2>{t.project.builtTitle}</h2>
          <ul>{t.project.built.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
        <section>
          <h2>{t.project.techTitle}</h2>
          <dl className="project-tech">
            {t.project.tech.map(([name, use]) => (
              <div key={name}>
                <dt><bdi>{name}</bdi></dt>
                <dd>{use}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section>
          <h2>{t.project.demoTitle}</h2>
          <p>{t.project.demo}</p>
        </section>
      </div>

      <div className="project-links">
        <a href={REPO} className="btn btn-primary">{t.project.code}</a>
        <a href={GITHUB} className="btn">{t.project.profile}</a>
      </div>
    </div>
  );
}

export default Project;
