import Header from "@/components/Header";
import TopBanner from "@/components/TopBanner";
import HeroSection from "@/components/HeroSection";
import LatestNews from "@/components/LatestNews";
import HowWeWork from "@/components/HowWeWork";
import Spotlight from "@/components/Spotlight";
import Reports from "@/components/Reports";
import Videos from "@/components/Videos";
import QuickTakes from "@/components/QuickTakes";
import DonateBanner from "@/components/DonateBanner";
import Footer from "@/components/Footer";
import DonateModal from "@/components/DonateModal";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#f7f5f1" }}>
      <TopBanner />
      <Header />
      <main>
        <HeroSection />
        <LatestNews />
        <HowWeWork />
        <Spotlight />
        <Reports />
        <Videos />
        <QuickTakes />
        <DonateBanner />
      </main>
      <Footer />
      <DonateModal />
    </div>
  );
}
