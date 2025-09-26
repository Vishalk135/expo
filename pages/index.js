import DirectorySection from '@/components/DirectorySection';
import Header from '../components/Header';
import HorizontalCarousel from '@/components/HorizontalCarousel';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Grid from '@/components/Grid';

export default function Home() {
  return (
    <>
    <Hero />
    <Header />
    <DirectorySection />
    <HorizontalCarousel />
    <Grid />
    <Footer />
    </>
  );
}
