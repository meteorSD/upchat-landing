import { useTranslations } from 'next-intl';
import { COMPANY_NAMES } from '@/lib/constants';

export function SocialProofSection() {
  const t = useTranslations('socialProof');

  return (
    <section className="py-12 bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-medium text-gray-500 mb-8">
            {t('title')}
          </p>
          <div className="flex items-center justify-center flex-wrap gap-8 sm:gap-12">
            {COMPANY_NAMES.map((company) => (
              <div key={company} className="text-gray-400 font-medium text-lg">
                {company}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}