import { useTranslations } from 'next-intl';
import { Button } from '../ui/button';

export function HeroSection() {
  const t = useTranslations('hero');

  return (
    <section className="relative py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="max-w-xl lg:max-w-none">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-6">
              {t('headline')}
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">
              {t('subheading')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" size="lg" className="text-base px-8">
                {t('primaryCta')}
              </Button>
              <Button variant="secondary" size="lg" className="text-base px-8">
                {t('secondaryCta')}
              </Button>
            </div>
          </div>

          {/* Agent Interface Mockup */}
          <div className="relative">
            <div className="bg-white rounded-xl overflow-hidden shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_8px_30px_rgba(0,0,0,0.08)]">
              <div className="border-b border-gray-200 bg-[#fafafa] px-4 py-3 flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                <span className="ml-3 text-xs font-medium text-gray-500 font-mono">
                  upchat · agent session
                </span>
              </div>
              <div className="p-5 space-y-3">
                <div className="rounded-lg bg-[#fafafa] p-3 shadow-[0_0_0_1px_rgba(0,0,0,0.06)]">
                  <div className="text-[11px] uppercase tracking-wide text-gray-400 font-mono mb-1">
                    tool · create_agent
                  </div>
                  <div className="text-sm text-gray-800 font-mono">
                    id: workflow-bot · status: provisioning
                  </div>
                </div>
                <div className="rounded-lg bg-[#fafafa] p-3 shadow-[0_0_0_1px_rgba(0,0,0,0.06)]">
                  <div className="text-[11px] uppercase tracking-wide text-gray-400 font-mono mb-1">
                    tool · load_skills
                  </div>
                  <div className="text-sm text-gray-800 font-mono">
                    loaded 3 skills · integrations ready
                  </div>
                </div>
                <div className="rounded-lg bg-[#fafafa] p-3 shadow-[0_0_0_1px_rgba(0,0,0,0.06)]">
                  <div className="text-[11px] uppercase tracking-wide text-gray-400 font-mono mb-1">
                    tool · connect_channels
                  </div>
                  <div className="text-sm text-gray-800 font-mono">
                    slack · discord · connected
                  </div>
                </div>
                <div className="rounded-lg bg-[#ebf5ff] p-3 shadow-[0_0_0_1px_rgba(0,112,243,0.2)]">
                  <div className="text-[11px] uppercase tracking-wide text-[#0068d6] font-mono mb-1">
                    status
                  </div>
                  <div className="text-sm text-[#171717] font-medium font-mono">
                    WorkflowBot is live
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}