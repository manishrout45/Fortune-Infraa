import AboutSection from "../components/AboutSection";
import ServiceSection from "../components/ServiceSection";
import HeroSection from "../components/HeroSection";
import ScrollPromo from "../components/ScrollPromo";
import WhyChooseUs from "../components/WhyChooseUs";
import useScrollFade from "../hooks/useScrollFade";
import ApproachSection from "../components/ApproachSection";
import TestimonialsSection from "../components/TestimonialsSection";
import BlogSection from "../components/BlogSection";
import FeaturedCreations from "../components/FeaturedCreations";
import CTASection from "../components/CTASection";
import StatsSection from "../components/StatsSection";

const Home = () => {
  useScrollFade(); // default class "fade-up"

  return (
    <>
      <HeroSection className="fade-up" />
      <AboutSection className="fade-right" />
      <StatsSection />
      <WhyChooseUs />
      <ScrollPromo className="zoom-in" />
      <FeaturedCreations className="fade-left" />
      <ApproachSection className="fade-up" />
      <TestimonialsSection className="fade-right" />
      <BlogSection className="fade-up" />
      <CTASection />

    </>
  );
};

export default Home;
