'use client';

import { useLocale } from '@/hooks/use-locale';
import { Button } from '@/components/ui/button';

const UKFlag = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-4" viewBox="0 0 60 30">
    <clipPath id="a">
      <path d="M0 0h60v30H0z" />
    </clipPath>
    <clipPath id="b">
      <path d="M30 15h30v15zv-15h-30z" />
    </clipPath>
    <g clipPath="url(#a)">
      <path d="M0 0v30h60V0z" fill="#00247d" />
      <path
        d="M0 0l60 30m0-30L0 30"
        stroke="#fff"
        strokeWidth="6"
      />
      <path
        d="M0 0l60 30m0-30L0 30"
        clipPath="url(#b)"
        stroke="#cf142b"
        strokeWidth="4"
      />
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#cf142b" strokeWidth="6" />
    </g>
  </svg>
);

const ROFlag = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-4" viewBox="0 0 900 600">
        <rect width="300" height="600" fill="#002B7F"/>
        <rect x="300" width="300" height="600" fill="#FCD116"/>
        <rect x="600" width="300" height="600" fill="#CE1126"/>
    </svg>
);


export default function LanguageSwitcher() {
  const { setLocale } = useLocale();

  return (
    <div className="flex gap-2">
      <Button variant="ghost" size="icon" onClick={() => setLocale('en')}>
        <UKFlag />
      </Button>
      <Button variant="ghost" size="icon" onClick={() => setLocale('ro')}>
        <ROFlag />
      </Button>
    </div>
  );
}
