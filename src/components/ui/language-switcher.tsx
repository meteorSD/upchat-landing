'use client';

import { useRouter, usePathname } from '@/i18n/config';
import { Button } from './button';
import { useParams } from 'next/navigation';

export function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  
  const currentLocale = params.locale as string;

  const switchLanguage = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <div className="flex items-center gap-1">
      <Button
        variant={currentLocale === 'en' ? 'secondary' : 'ghost'}
        size="sm"
        onClick={() => switchLanguage('en')}
        className="text-xs"
      >
        EN
      </Button>
      <Button
        variant={currentLocale === 'fr' ? 'secondary' : 'ghost'}
        size="sm"
        onClick={() => switchLanguage('fr')}
        className="text-xs"
      >
        FR
      </Button>
    </div>
  );
}