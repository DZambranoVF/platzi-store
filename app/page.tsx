import HeroSection from '@/components/home/HeroSection';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import ManifestoStrip from '@/components/home/ManifestoStrip';
import QuickCategories from '@/components/home/QuickCategories';
import SocialProof from '@/components/home/SocialProof';
import Newsletter from '@/components/home/Newsletter';

export default function Home() {
  return (
    <main className="w-full">
      <HeroSection />
      <FeaturedProducts />
      <ManifestoStrip />
      <QuickCategories />
      <SocialProof />
      <Newsletter />
    </main>
  );
}
