import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/layout/Header";
import Hero from "./sections/Home/Hero";
import CourseMarquee from "./components/common/CourseMarquee";
import WhyChooseUs from "./sections/Home/WhyChooseUs";
import AboutPreview from "./sections/Home/AboutPreview";
import AcademicPrograms from "./sections/Home/AcademicPrograms";
import CampusLife from "./pages/Home/CampusLife";
import AdmissionsCTA from "./pages/Home/AdmissionsCTA";
import Footer from "./components/layout/Footer";
import VisionMission from "./pages/Home/VisionMission";
import Loader from "./components/common/Loader";
import Science from "./pages/Academics/Science";
import Commerce from "./pages/Academics/Commerce";
import Arts from "./pages/Academics/Arts";
import About from "./pages/About/About";
import LeadershipMessage from "./pages/About/LeadershipMessage";
import ChairmanMessage from "./pages/About/ChairmanMessage";
import TrusteeMessage from "./pages/About/TrusteeMessage";
import CeoMessage from "./pages/About/CeoMessage";
import CfoMessage from "./pages/About/CfoMessage";
import PrincipalMessage from "./pages/About/PrincipalMessage";
import VicePrincipalMessage from "./pages/About/VicePrincipalMessage";


function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isLoading) return undefined;

    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 2350);

    return () => window.clearTimeout(timer);
  }, [isLoading]);

  useEffect(() => {
    if (isLoading) return undefined;

    const sections = [...document.querySelectorAll("main > section")].filter(
      (section) => !section.classList.contains("hero")
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("scroll-section--visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8%" }
    );

    sections.forEach((section) => {
      section.classList.add("scroll-section");
      if (!section.classList.contains("why-choose")) {
        const revealItems = section.querySelectorAll(
          "h2, h3, p, img, .btn, [class$='__media'], [class$='__panel'], [class$='__card']"
        );
        revealItems.forEach((item, index) => {
          item.classList.add("scroll-reveal-item");
          item.style.setProperty("--reveal-delay", `${Math.min(index * 85, 680)}ms`);
        });
      }
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, [isLoading]);

  return (
    <div className={`app-shell ${isLoading ? "app-shell--loading" : "app-shell--ready"}`}>
      {isLoading && <Loader />}
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <main>
              <Hero />
              <CourseMarquee />
              <VisionMission />
              <AboutPreview />
              <WhyChooseUs />
              <AcademicPrograms />
              <CampusLife />
              <AdmissionsCTA />
            </main>
          }
        />
        <Route path="/academic/science" element={<Science />} />
        <Route path="/academic/commerce" element={<Commerce />} />
        <Route path="/academic/arts" element={<Arts />} />
        <Route path="/about" element={<About />} />
        <Route path="/about/chairman-message" element={<LeadershipMessage />} />
        <Route path="/about/chairman-message" element={<ChairmanMessage />} />
        <Route path="/about/trustee-message" element={<TrusteeMessage />} />
        <Route path="/about/ceo-message" element={<CeoMessage />} />
        <Route path="/about/cfo-message" element={<CfoMessage />} />
        <Route path="/about/principal-message" element={<PrincipalMessage />} />
        <Route path="/about/vice-principal-message" element={<VicePrincipalMessage />} />
        <Route path="/academic" element={<Science />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
