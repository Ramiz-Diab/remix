import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <div className="wrap page">
      <div className="notice">
        <h1>{t.notFound.title}</h1>
        <p>{t.notFound.hint}</p>
        <Link to="/" className="btn btn-primary">{t.notFound.home}</Link>
      </div>
    </div>
  );
}
