import Header from '@/components/Header';
import ScrollSequence from '@/components/ScrollSequence';
import ProductSection from '@/components/ProductSection';
import SustainabilitySection from '@/components/SustainabilitySection';
import UseCasesSection from '@/components/UseCasesSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <ScrollSequence />
        <ProductSection />
        <SustainabilitySection />
        <UseCasesSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
