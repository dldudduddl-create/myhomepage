import React from 'react';
import type { Metadata } from 'next';
import StorefrontStudio from '@/components/store/StorefrontStudio';
import { englishStoreConfig } from '@/data/store-config-en';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: `${englishStoreConfig.brand.name} · Lee Jae-ha Kimchi | ${englishStoreConfig.brand.slogan}`,
  description: englishStoreConfig.brand.heroSubtitle,
};

export default function EnglishHomePage() {
  return <StorefrontStudio initialConfig={englishStoreConfig} initialLocale="en" />;
}
