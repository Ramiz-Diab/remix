import { useState } from 'react';
import Field from '../components/Field/Field';
import { useLanguage } from '../contexts/LanguageContext';
import { useForm } from '../lib/useForm';
import './ContactUs.css';

const EMAIL = 'arab@remix.com';

function ContactUs() {
  const { t } = useLanguage();
  const [opened, setOpened] = useState(false);

  // No mail backend: hand the finished message to the visitor's own email app.
  const { errors, formProps } = useForm(({ name, email, subject, message }) => {
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href =
      `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  });

  return (
    <div className="wrap page">
      <div className="page-intro"><h1>{t.contact.title}</h1></div>

      <div className="contact">
        <form {...formProps}>
          <h2>{t.contact.form}</h2>
          <div className="contact-pair">
            <Field label={t.contact.name} name="name" autoComplete="name"
              placeholder={t.contact.namePh} error={errors.name} />
            <Field label={t.contact.email} name="email" type="email" autoComplete="email" dir="ltr"
              placeholder="your@email.com" error={errors.email} />
          </div>
          <Field label={t.contact.subject} name="subject"
            placeholder={t.contact.subjectPh} error={errors.subject} />
          <Field label={t.contact.message} name="message" as="textarea" rows="5"
            placeholder={t.contact.messagePh} error={errors.message} />
          <button type="submit" className="btn btn-primary">{t.contact.send}</button>
          <div role="status">
            {opened && (
              <p className="contact-opened">{t.contact.opened} <bdi>{EMAIL}</bdi></p>
            )}
          </div>
        </form>

        <aside className="contact-info">
          <h2>{t.contact.info}</h2>
          <dl>
            <div>
              <dt>{t.contact.emailShort}</dt>
              <dd><a href={`mailto:${EMAIL}`}><bdi>{EMAIL}</bdi></a></dd>
            </div>
            <div>
              <dt>{t.contact.phone}</dt>
              <dd className="num"><bdi dir="ltr">+966 50 XXXX XXXX</bdi></dd>
            </div>
            <div>
              <dt>{t.contact.hours}</dt>
              <dd>{t.contact.hoursValue}<small>{t.contact.zone}</small></dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}

export default ContactUs;
