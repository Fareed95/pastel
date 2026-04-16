import WelcomePopup from '@/components/mahendra/WelcomePopup';
import Navbar from '@/components/mahendra/Navbar';
import HeroBanner from '@/components/mahendra/HeroBanner';
import MarqueeBanner from '@/components/mahendra/MarqueeBanner';
import CollectionsGrid from '@/components/mahendra/CollectionsGrid';
import BannerImage from '@/components/mahendra/BannerImage';
import FeaturedProducts from '@/components/mahendra/FeaturedProducts';
import EverydayDemifine from '@/components/mahendra/EverydayDemifine';
import BestPicksCarousel from '@/components/mahendra/BestPicksCarousel';
import GiftCombosBanner from '@/components/mahendra/GiftCombosBanner';
import OfferBanner from '@/components/mahendra/OfferBanner';
import WhyChooseUs from '@/components/mahendra/WhyChooseUs';
import TestimonialsMarquee from '@/components/mahendra/TestimonialsMarquee';
import VisitUs from '@/components/mahendra/VisitUs';
import InstagramSection from '@/components/mahendra/InstagramSection';
import Footer from '@/components/mahendra/Footer';

export default function Home() {
  return (
    <main className="w-full">
      <WelcomePopup />
      <Navbar />
      <HeroBanner />
      <MarqueeBanner />
      <CollectionsGrid />
      <BannerImage />
      <FeaturedProducts />
      <EverydayDemifine />
      <GiftCombosBanner />
      <BestPicksCarousel />
      <OfferBanner />
      <WhyChooseUs />
      <TestimonialsMarquee />
      <VisitUs />
      <InstagramSection />
      <Footer />
    </main>
  );
}
