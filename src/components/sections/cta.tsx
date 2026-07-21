'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '../ui/button';

export function CTASection() {
  const t = useTranslations('cta');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // This is a mockup - no real form submission
    alert('This is a demo signup form');
    setEmail('');
  };

  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-4">
          {t('title')}
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          {t('subtitle')}
        </p>
        
        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="flex gap-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('emailPlaceholder')}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
            <Button type="submit" variant="primary" className="px-6">
              {t('button')}
            </Button>
          </div>
          <p className="text-sm text-gray-500 mt-3">
            {t('note')}
          </p>
        </form>
      </div>
    </section>
  );
}