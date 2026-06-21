import SmoothScroll from "@/components/SmoothScroll";
import BootIntro from "@/components/BootIntro";
import CrosshairCursor from "@/components/CrosshairCursor";
import Sfx from "@/components/Sfx";
import Nav from "@/components/Nav";
import RPMGauge, { MobileRedlineBar } from "@/components/RPMGauge";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Pillars from "@/components/Pillars";
import FieldReports from "@/components/FieldReports";
import Signal from "@/components/Signal";
import Terminal from "@/components/Terminal";
import Origin from "@/components/Origin";
import Code from "@/components/Code";
import Join from "@/components/Join";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <SmoothScroll>
      <BootIntro />
      <CrosshairCursor />
      <Sfx />
      <MobileRedlineBar />
      <RPMGauge />
      <Nav />

      <main className="grain relative">
        <Hero />
        <Manifesto />
        <Pillars />
        <FieldReports />
        <Signal />
        <Terminal />
        <Origin />
        <Code />
        <Join />
        <Footer />
      </main>
    </SmoothScroll>
  );
}
