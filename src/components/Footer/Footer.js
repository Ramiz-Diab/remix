import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import './Footer.css';

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <ul>
          <li><Link to="/shop">{t.nav.shop}</Link></li>
          <li><Link to="/about">{t.nav.about}</Link></li>
          <li><Link to="/contact">{t.nav.contact}</Link></li>
        </ul>
        <p>{t.footer.rights}</p>
      </div>
    </footer>
  );
}
