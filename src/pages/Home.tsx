import Hero from '@/components/sections/Hero';
import Stats from '@/components/sections/Stats';
import Services from '@/components/sections/Services';
import HowItWorks from '@/components/sections/HowItWorks';
import SafetySection from '@/components/sections/SafetySection';
import DriveWithUs from '@/components/sections/DriveWithUs';
import Testimonials from '@/components/sections/Testimonials';
import Cities from '@/components/sections/Cities';
import AppDownload from '@/components/sections/AppDownload';

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <HowItWorks />
      <SafetySection />
      <DriveWithUs />
      <Testimonials />
      <Cities />
      <AppDownload />
    </>
  );
}
