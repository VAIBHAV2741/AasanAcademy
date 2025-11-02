import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import CoursesSection from "@/components/CoursesSection";
import SuccessSection from "@/components/SuccessSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import OfflineCenters from "@/components/OfflineCenters";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <CoursesSection />
        <SuccessSection />
        <WhyChooseSection />
     <OfflineCenters/>
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;