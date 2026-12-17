import { useContext, useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { CartContext } from '../../contexts/CartContext';
import { useLanguage } from '../../contexts/LanguageContext';
import Icon from '../Icon/Icon';
import { StarMark } from '../Pattern/Pattern';
import './Navigation.css';

function Navigation() {
  const { language, setLanguage, t } = useLanguage();
  const { cartItems } = useContext(CartContext);
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const links = [
    ['/', t.nav.home],
    ['/shop', t.nav.shop],
    ['/about', t.nav.about],
    ['/project', t.nav.project],
    ['/contact', t.nav.contact],
  ];

  return (
    <header className="site-header">
      <div className="wrap site-header-row">
        <Link to="/" className="brand" dir="ltr">
          <StarMark />
          {t.brand}
        </Link>

        <nav id="site-nav" className={open ? 'is-open' : ''} aria-label={t.nav.main}>
          <ul>
            {links.map(([to, label]) => (
              <li key={to}>
                <NavLink to={to} end={to === '/'} onClick={() => setOpen(false)}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header-actions">
          <button
            type="button"
            className="btn btn-small btn-plain lang-toggle"
            lang={language === 'ar' ? 'en' : 'ar'}
            onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
          >
            {t.nav.switchLanguage}
          </button>
          <Link to="/cart" className="btn btn-small btn-primary cart-link">
            <Icon name="bag" />
            <span className="cart-word">{t.nav.cart}</span>
            {totalQuantity > 0 && <span className="cart-count num">{totalQuantity}</span>}
          </Link>
          <button
            type="button"
            className="btn btn-icon menu-toggle"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navigation;
