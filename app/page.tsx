'use client';

import Header from '@/components/header';
import HomeHero from '@/components/home-hero';
import HomeServices from '@/components/home-services';
import HomeFeatured from '@/components/home-featured';
import HomeWhyUs from '@/components/home-why-us';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-grow">
        <HomeHero />
        <HomeServices />
        <HomeFeatured />
        <HomeWhyUs />
      </main>
      <Footer />
    </div>
  );
}
