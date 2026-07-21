import { useTranslations } from 'next-intl';
import { Button } from '../ui/button';
import { LanguageSwitcher } from '../ui/language-switcher';
import { NAVIGATION_ITEMS } from '@/lib/constants';

export function Header() {
  const t = useTranslations('header');

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <a href="#" className="text-2xl font-bold text-gray-900">
              Upchat
            </a>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {NAVIGATION_ITEMS.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
              >
                {t(`nav.${item.key as 'product' | 'features' | 'pricing' | 'docs'}`)}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <LanguageSwitcher />
            <Button variant="primary" size="sm">
              {t('cta')}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}