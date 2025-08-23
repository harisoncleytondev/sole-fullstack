'use client';
import translations from '../../locales/translations';
import UserContext from './UserContext';
import { useEffect, useState } from 'react';

type Languages = keyof typeof translations;
type TranslationKeys = keyof (typeof translations)[Languages];

const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguage] = useState<Languages>();

  useEffect(() => {
    if (localStorage.getItem('language') == null) return setLanguage('ptbr');

    const lang = localStorage.getItem('language');
    if (lang === 'ptbr' || lang === 'en') {
      setLanguage(lang);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('language', language || 'ptbr');
  }, [language]);

  const getTextByKey = (key: TranslationKeys) => {
    return translations[language || 'ptbr'][key];
  };

  return (
    <UserContext.Provider value={{ language, setLanguage, getTextByKey }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;
