
import Hero from '../components/home/Hero';
import Features from '../components/home/Features';
import TradingPlatforms from '../components/home/TradingPlatforms';
import Testimonials from '../components/home/Testimonials';
import CTASection from '../components/home/CTASection';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Features />
        <TradingPlatforms />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
