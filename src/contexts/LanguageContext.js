import { createContext, useContext, useLayoutEffect, useMemo, useState } from 'react';
import { strings } from '../lib/strings';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() =>
    localStorage.getItem('site-language') === 'ar' ? 'ar' : 'en'
  );

  useLayoutEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('site-language', language);
  }, [language]);

  const value = useMemo(
    () => ({ language, setLanguage, t: strings[language] }),
    [language]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);
