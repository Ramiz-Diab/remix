import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Field from '../components/Field/Field';
import { CartContext } from '../contexts/CartContext';
import { useLanguage } from '../contexts/LanguageContext';
import { buildOrder, saveOrder } from '../lib/orders';
import { formatPrice, splitName } from '../lib/tracks';
import { useForm } from '../lib/useForm';
import './Cart.css';
import './Checkout.css';

const FEE = 5;
const SLOW_SAVE_MS = 10000;
const METHOD_VALUES = ['credit-card', 'bank-transfer', 'digital-wallet'];

function Checkout() {
  const navigate = useNavigate();
  const { language, t } = useLanguage();
  const { cartItems, clearCart } = useContext(CartContext);
  const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const [saving, setSaving] = useState('idle'); // idle | saving | slow | failed
  const busy = saving === 'saving' || saving === 'slow';

  const { errors, formProps } = useForm(async ({ method }) => {
    if (busy) return;
    setSaving('saving');
    // Offline, Firestore keeps trying on its own. Sending again here could place the order twice.
    const timer = setTimeout(() => setSaving('slow'), SLOW_SAVE_MS);
    try {
      const orderNumber = await saveOrder(buildOrder(method, cartItems, FEE, language));
      navigate('/order-success', { state: { orderNumber } });
      clearCart();
    } catch (error) {
      console.error('Could not save the order:', error.code);
      setSaving('failed');
    } finally {
      clearTimeout(timer);
    }
  });

  if (cartItems.length === 0) {
    return (
      <div className="wrap page">
        <div className="page-intro"><h1>{t.checkout.title}</h1></div>
        <div className="notice">
          <h2>{t.cart.empty}</h2>
          <p>{t.cart.emptyHint}</p>
          <Link to="/shop" className="btn btn-primary">{t.cart.browse}</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="wrap page">
      <div className="page-intro"><h1>{t.checkout.title}</h1></div>

      <form className="cart checkout" {...formProps}>
        <div className="checkout-fields">
          <h2>{t.checkout.info}</h2>
          <p className="checkout-demo">{t.checkout.demo}</p>
          <Field label={t.checkout.name} name="name" autoComplete="name" maxLength={100}
            placeholder={t.checkout.namePh} error={errors.name} />
          <div className="checkout-pair">
            <Field label={t.checkout.email} name="email" type="email" autoComplete="email" dir="ltr" maxLength={200}
              placeholder="your@email.com" error={errors.email} />
            <Field label={t.checkout.phone} name="phone" type="tel" autoComplete="tel" dir="ltr" maxLength={20}
              placeholder="+966 50 000 0000" error={errors.phone} />
          </div>

          <fieldset className="field methods" aria-describedby={errors.method ? 'method-error' : undefined}>
            <legend className="field-legend">{t.checkout.payment}</legend>
            <div>
              {t.checkout.methods.map((label, i) => (
                <label key={METHOD_VALUES[i]}>
                  <input type="radio" name="method" value={METHOD_VALUES[i]} required />
                  <span>{label}</span>
                </label>
              ))}
            </div>
            {errors.method && <p className="field-error" id="method-error">{t.errors[errors.method]}</p>}
          </fieldset>
        </div>

        <aside className="summary">
          <h2>{t.checkout.summary}</h2>
          <ul className="summary-items">
            {cartItems.map((item) => (
              <li key={item.id}>
                <span><bdi>{splitName(item.name).title}</bdi>{item.quantity > 1 && ` × ${item.quantity}`}</span>
                <span className="num">{formatPrice(item.price * item.quantity, language)}</span>
              </li>
            ))}
          </ul>
          <ul className="summary-sums">
            <li>
              <span>{t.checkout.remixes(count)}</span>
              <span className="num">{formatPrice(subtotal, language)}</span>
            </li>
            <li>
              <span>{t.checkout.fees}</span>
              <span className="num">{formatPrice(FEE, language)}</span>
            </li>
          </ul>
          <p className="summary-total">
            <span>{t.checkout.total}</span>
            <strong className="num">{formatPrice(subtotal + FEE, language)}</strong>
          </p>
          <button type="submit" className="btn btn-primary btn-wide" aria-disabled={busy}>
            {busy ? t.checkout.saving : t.checkout.confirm}
          </button>
          <div role="status">
            {saving === 'slow' && <p className="checkout-note">{t.checkout.slow}</p>}
            {saving === 'failed' && <p className="checkout-note field-error">{t.checkout.failed}</p>}
          </div>
        </aside>
      </form>
    </div>
  );
}

export default Checkout;
