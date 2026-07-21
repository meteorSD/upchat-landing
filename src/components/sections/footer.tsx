import { useTranslations } from 'next-intl';

const footerSections = [
  {
    key: 'product',
    links: ['features', 'pricing', 'docs', 'api']
  },
  {
    key: 'company', 
    links: ['about', 'blog', 'careers', 'contact']
  },
  {
    key: 'resources',
    links: ['guides', 'tutorials', 'community', 'support']
  },
  {
    key: 'legal',
    links: ['privacy', 'terms', 'security']
  }
] as const;

export function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className="bg-gray-900 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Logo and description */}
          <div className="lg:col-span-1">
            <div className="text-2xl font-bold mb-4">Upchat</div>
            <p className="text-gray-400 text-sm">
              {t('description')}
            </p>
          </div>

          {/* Footer links */}
          {footerSections.map((section) => (
            <div key={section.key}>
              <h3 className="font-semibold text-white mb-4">
                {t(`${section.key}.title`)}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      {t(`${section.key}.links.${link}`)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="text-center text-sm text-gray-400">
            {t('copyright')}
          </div>
        </div>
      </div>
    </footer>
  );
}