'use client';

import React, { createContext, useContext, useState, ReactNode, useMemo } from 'react';
import en from '@/locales/en.json';
import ro from '@/locales/ro.json';

type Locale = 'en' | 'ro';

const translations = { en, ro };

type LocaleContextType = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: typeof en;
};

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('en');

  const value = useMemo(() => {
    return {
        locale,
        setLocale,
        t: translations[locale],
    }
  }, [locale]);

  return (
    <LocaleContext.Provider value={value}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (context === undefined) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return context;
}
