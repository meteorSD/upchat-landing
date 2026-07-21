import { useTranslations } from 'next-intl';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';

const tiers = ['free', 'pro', 'enterprise'] as const;

export function PricingSection() {
  const t = useTranslations('pricing');

  return (
    <section id="pricing" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-4">
            {t('title')}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-2">
            {t('subtitle')}
          </p>
          <p className="text-sm text-gray-500 italic">
            {t('note')}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier) => (
            <Card key={tier} className={`relative ${
              tier === 'pro' ? 'border-black shadow-lg scale-105' : ''
            }`}>
              {tier === 'pro' && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge variant="default" className="bg-black text-white">
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">
                  {t(`tiers.${tier}.name`)}
                </CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold">
                    {t(`tiers.${tier}.price`)}
                  </span>
                  {tier !== 'enterprise' && (
                    <span className="text-gray-500 ml-1">
                      {t(`tiers.${tier}.period`)}
                    </span>
                  )}
                </div>
                <CardDescription className="mt-2">
                  {t(`tiers.${tier}.description`)}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <ul className="space-y-3">
                  {(t.raw(`tiers.${tier}.features`) as string[]).map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <svg className="w-4 h-4 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button 
                  variant={tier === 'pro' ? 'primary' : 'secondary'} 
                  className="w-full"
                >
                  {t(`tiers.${tier}.cta`)}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}