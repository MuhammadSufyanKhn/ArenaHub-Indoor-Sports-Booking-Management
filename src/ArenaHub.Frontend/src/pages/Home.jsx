import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { SportsSection } from '../components/SportsSection';
import { FeaturedVenuesSection } from '../components/FeaturedVenuesSection';
import { CtaSection } from '../components/CtaSection';

export const Home = () => {
  return (
    <div className="home-page">
      <HeroSection />
      <SportsSection />
      <FeaturedVenuesSection />
      <CtaSection />
    </div>
  );
};

export default Home;
