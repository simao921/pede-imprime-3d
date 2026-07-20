import { HeroHome } from '@/components/sections/HeroHome';
import { BrandStrip } from '@/components/sections/BrandStrip';
import { CapabilitiesSection } from '@/components/sections/CapabilitiesSection';
import { FeaturedProducts } from '@/components/sections/FeaturedProducts';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { GalleryParallax } from '@/components/sections/GalleryParallax';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { CTASection } from '@/components/sections/CTASection';

export default function HomePage() {
  return (
    <>
      <HeroHome />
      <BrandStrip />
      <CapabilitiesSection />
      <FeaturedProducts />
      <ProcessSection />
      <GalleryParallax />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
