import { useContext } from 'react';
import { Link } from 'react-router-dom';
import Cover from '../components/Cover/Cover';
import Icon from '../components/Icon/Icon';
import { CartContext } from '../contexts/CartContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useRemixes } from '../contexts/RemixesContext';
import { formatPrice, splitName } from '../lib/tracks';
import './Cart.css';

function Cart() {
  const { language, t } = useLanguage();
  const { remixes } = useRemixes();
  const { cartItems, removeFromCart } = useContext(CartContext);
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="wrap page">
      <div className="page-intro"><h1>{t.cart.title}</h1></div>

      {cartItems.length === 0 ? (
        <div className="notice">
          <h2>{t.cart.empty}</h2>
          <p>{t.cart.emptyHint}</p>
          <Link to="/shop" className="btn">{t.cart.browse}</Link>
        </div>
      ) : (
        <div className="cart">
          <ul className="cart-list">
            {cartItems.map((item) => {
              const { title, artist } = splitName(item.name);
              const index = remixes.find((track) => track.id === item.id)?.index;
              return (
                <li key={item.id}>
                  <Cover track={{ title, artist, index }} mini />
                  <div className="cart-item">
                    <Link to={`/product/${item.id}`}><bdi>{title}</bdi></Link>
                    {artist && <p><bdi>{artist}</bdi></p>}
                    <p className="num">
                      {t.cart.quantity}: {item.quantity}
                      {item.quantity > 1 && ` (${formatPrice(item.price, language)} ${t.cart.each})`}
                    </p>
                  </div>
                  <strong className="num">{formatPrice(item.price * item.quantity, language)}</strong>
                  <button
                    type="button"
                    className="btn btn-small btn-plain cart-remove"
                    aria-label={`${t.cart.remove}: ${item.name}`}
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Icon name="trash" />
                    <span>{t.cart.remove}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <aside className="summary">
            <p className="summary-total">
              <span>{t.cart.total}</span>
              <strong className="num">{formatPrice(total, language)}</strong>
            </p>
            <p className="summary-note">{t.cart.feeNote}</p>
            <Link to="/checkout" className="btn btn-primary btn-wide">{t.cart.checkout}</Link>
            <Link to="/shop" className="btn btn-wide summary-back">{t.cart.keep}</Link>
          </aside>
        </div>
      )}
    </div>
  );
}

export default Cart;
