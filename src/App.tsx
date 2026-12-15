import { Preloader } from './components/common/Preloader';
import { ScrollToTop } from './components/common/ScrollToTop';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { TopBar } from './components/layout/TopBar';
import { AboutSection } from './components/sections/AboutSection';
import { BannerSection } from './components/sections/BannerSection';
import { BlogSection } from './components/sections/BlogSection';
import { PartnerSection } from './components/sections/PartnerSection';
import { ProcessSection } from './components/sections/ProcessSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { RequestCallBackSection } from './components/sections/RequestCallBackSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { TeamSection } from './components/sections/TeamSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { WhyChooseUsSection } from './components/sections/WhyChooseUsSection';

export function App() {
  return (
    <>
      <Preloader />
      <TopBar />
      <Header />
      <main>
        <BannerSection />
        <AboutSection />
        <ServicesSection />
        <ProcessSection />
        <WhyChooseUsSection />
        <PartnerSection />
        <TeamSection />
        <ProjectsSection />
        <RequestCallBackSection />
        <TestimonialsSection />
        <BlogSection />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}

export default App;
