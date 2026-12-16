import { useState } from 'react';
import { Preloader } from './components/common/Preloader';
import { ScrollToTop } from './components/common/ScrollToTop';
import { VideoModal } from './components/common/VideoModal';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { AboutSection } from './components/sections/AboutSection';
import { BannerSection } from './components/sections/BannerSection';
import { BlogSection } from './components/sections/BlogSection';
import { ContactSection } from './components/sections/ContactSection';
import { FeaturesSection } from './components/sections/FeaturesSection';
import { FunFactorSection } from './components/sections/FunFactorSection';
import { PartnerSection } from './components/sections/PartnerSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { WhyChooseUsSection } from './components/sections/WhyChooseUsSection';

export function App() {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  return (
    <>
      <Preloader />
      <Header />
      <main>
        <BannerSection />
        <FeaturesSection />
        <ServicesSection />
        <PartnerSection />
        <AboutSection />
        <WhyChooseUsSection onOpenVideo={setVideoUrl} />
        <TestimonialsSection />
        <ProjectsSection />
        <ContactSection />
        <FunFactorSection />
        <BlogSection />
      </main>
      <Footer />
      <ScrollToTop />
      <VideoModal videoUrl={videoUrl} onClose={() => setVideoUrl(null)} />
    </>
  );
}

export default App;
