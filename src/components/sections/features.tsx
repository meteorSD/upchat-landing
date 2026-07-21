import { useTranslations } from 'next-intl';

const features = [
  { key: 'orchestration' as const, label: '01' },
  { key: 'skills' as const, label: '02' },
  { key: 'multichannel' as const, label: '03' },
  { key: 'devtools' as const, label: '04' },
  { key: 'nocode' as const, label: '05' },
  { key: 'enterprise' as const, label: '06' },
];

export function FeaturesSection() {
  const t = useTranslations('features');

  return (
    <section id="features" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-4">
            {t('title')}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div key={feature.key} className="group">
              <div className="bg-white rounded-lg p-6 h-full shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_2px_2px_rgba(0,0,0,0.04)] hover:shadow-[0_0_0_1px_rgba(0,0,0,0.12),0_8px_24px_rgba(0,0,0,0.06)] transition-shadow">
                <div className="mb-4 inline-flex h-8 items-center rounded-full bg-[#ebf5ff] px-3 text-xs font-medium text-[#0068d6] font-mono">
                  {feature.label}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {t(`items.${feature.key}.title`)}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {t(`items.${feature.key}.description`)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
