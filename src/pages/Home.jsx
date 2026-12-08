import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import TrustBar from '../components/TrustBar';
import ExpertOverview from '../components/ExpertOverview';
import ServicesGrid from '../components/ServicesGrid';
import RapidResponse from '../components/RapidResponse';
import WhyChooseUs from '../components/WhyChooseUs';
import RestorationProcess from '../components/RestorationProcess';
import Testimonials from '../components/Testimonials';
import Stats from '../components/Stats';
import FAQ from '../components/FAQ';
import ServiceAreas from '../components/ServiceAreas';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';
import useSeo from '../hooks/useSeo';

function Home() {
  useSeo({
    title: '24/7 Water, Fire & Storm Damage Restoration DFW | DryState',
    description:
      'DryState LLC handles water, fire, storm and mold damage restoration across Dallas-Fort Worth. IICRC certified crews, 60-minute response. Call 214-785-1130.',
  });
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <Hero />
      <TrustBar />
      <ExpertOverview />
      <ServicesGrid />
      <RapidResponse />
      <WhyChooseUs />
      <RestorationProcess />
      <Testimonials />
      <Stats />
      <FAQ />
      <ServiceAreas />
      <CTASection />
      <Footer />
    </main>
  );
}

export default Home;
