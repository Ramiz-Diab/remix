import { useLanguage } from '../../contexts/LanguageContext';
import { useRemixes } from '../../contexts/RemixesContext';

// What to show in place of the remixes when there are none to list.
export default function CatalogNotice() {
  const { t } = useLanguage();
  const { status, retry } = useRemixes();

  if (status === 'error') {
    return (
      <div className="notice" role="alert">
        <h2>{t.catalog.error}</h2>
        <p>{t.catalog.errorHint}</p>
        <button type="button" className="btn btn-primary" onClick={retry}>{t.catalog.retry}</button>
      </div>
    );
  }
  return <div className="notice"><p>{t.catalog.empty}</p></div>;
}
