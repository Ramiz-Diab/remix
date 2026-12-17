import { Link, Navigate, useLocation } from 'react-router-dom';
import { StarMark } from '../components/Pattern/Pattern';
import { useLanguage } from '../contexts/LanguageContext';
import './OrderSuccess.css';

function OrderSuccess() {
  const { t } = useLanguage();
  const orderNumber = useLocation().state?.orderNumber;

  // Without a saved order there is nothing to confirm.
  if (!orderNumber) return <Navigate to="/shop" replace />;

  return (
    <div className="wrap page">
      <div className="receipt">
        <span className="receipt-mark"><StarMark size={96} /></span>
        <h1>{t.success.title}</h1>
        <p className="receipt-message">{t.success.message}</p>
        <dl>
          <div>
            <dt>{t.success.number}</dt>
            <dd className="num"><bdi>#{orderNumber}</bdi></dd>
          </div>
          <div>
            <dt>{t.success.status}</dt>
            <dd>{t.success.processing}</dd>
          </div>
        </dl>
        <p>{t.success.delivery}</p>
        <Link to="/" className="btn btn-primary btn-wide">{t.success.back}</Link>
      </div>
    </div>
  );
}

export default OrderSuccess;
