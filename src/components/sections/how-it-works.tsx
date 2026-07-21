import { useTranslations } from 'next-intl';

const steps = [
  {
    key: 'create',
    label: '01',
    mockup: (
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
        <div className="bg-gray-50 border-b px-4 py-2">
          <div className="text-sm font-medium text-gray-700">Agent Builder</div>
        </div>
        <div className="p-4 space-y-3">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Agent Name</label>
            <div className="bg-blue-50 border border-blue-200 rounded px-3 py-2 text-sm">
              WorkflowBot
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Personality</label>
            <div className="bg-gray-50 border rounded px-3 py-2 text-sm text-gray-600">
              Helpful, technical, efficient...
            </div>
          </div>
          <div className="flex gap-2">
            <div className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">API Expert</div>
            <div className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">Task Manager</div>
          </div>
        </div>
      </div>
    )
  },
  {
    key: 'skills',
    label: '02',
    mockup: (
      <div className="bg-gray-900 rounded-lg overflow-hidden shadow-sm font-mono text-sm">
        <div className="bg-gray-800 px-3 py-2 text-gray-300 border-b border-gray-700">
          skills/api-integration.ts
        </div>
        <div className="p-4 text-gray-300 space-y-1">
          <div><span className="text-purple-400">export</span> <span className="text-blue-400">function</span> <span className="text-yellow-400">fetchUserData</span>() {'{'}</div>
          <div className="pl-2"><span className="text-green-400">// Custom skill implementation</span></div>
          <div className="pl-2"><span className="text-red-400">return</span> <span className="text-cyan-400">api</span>.<span className="text-yellow-400">get</span>(<span className="text-orange-400">'/users'</span>);</div>
          <div>{'}'}</div>
        </div>
      </div>
    )
  },
  {
    key: 'deploy',
    label: '03',
    mockup: (
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
        <div className="bg-gray-50 border-b px-4 py-2">
          <div className="text-sm font-medium text-gray-700">Deployment Status</div>
        </div>
        <div className="p-4 space-y-3">
          {[
            { platform: 'Slack', status: 'Connected', color: 'green' },
            { platform: 'Discord', status: 'Connected', color: 'green' },
            { platform: 'Web Chat', status: 'Connected', color: 'green' },
            { platform: 'API', status: 'Active', color: 'blue' }
          ].map((item) => (
            <div key={item.platform} className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">{item.platform}</span>
              <span className={`px-2 py-1 text-xs rounded-full ${
                item.color === 'green' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
              }`}>
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    )
  }
];

export function HowItWorksSection() {
  const t = useTranslations('howItWorks');

  return (
    <section className="py-20 sm:py-24 bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-4">
            {t('title')}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        <div className="space-y-16">
          {steps.map((step, index) => (
            <div key={step.key} className={`grid lg:grid-cols-2 gap-12 items-center ${
              index % 2 === 1 ? 'lg:flex-row-reverse' : ''
            }`}>
              {/* Content */}
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                    {index + 1}
                  </div>
                  <div className="text-xs font-mono text-gray-500">{step.label}</div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {t(`steps.${step.key as 'create' | 'skills' | 'deploy'}.title`)}
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {t(`steps.${step.key as 'create' | 'skills' | 'deploy'}.description`)}
                </p>
              </div>

              {/* Mockup */}
              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <div className="relative">
                  {step.mockup}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}