import Hero from "@/components/Hero";
import EmotionalSection from "@/components/EmotionalSection";
import FeaturedProducts from "@/components/FeaturedProducts";
import ShopByCategory from "@/components/ShopByCategory";
import WhyChooseUs from "@/components/WhyChooseUs";
import HowItWorks from "@/components/HowItWorks";
import PersonalizedMessage from "@/components/PersonalizedMessage";
import RakshaBandhanCTA from "@/components/RakshaBandhanCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <EmotionalSection />
      <FeaturedProducts />
      <ShopByCategory />
      <WhyChooseUs />
      <HowItWorks />
      <PersonalizedMessage />
      <RakshaBandhanCTA />
    </>
  );
}
