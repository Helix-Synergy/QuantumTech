import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import QuickLinks from "./components/ui/QuickLinks";
import ScrollToTop from "./components/ScrollToTop";
import EpmTemplate from "./components/epms/EpmTemplate";
import OratorDetails from "./components/orators/OratorsDetails";
import Venue from "./pages/Venue";

// Pages (eagerly loaded)
import Home from "./pages/Home";
import Orators from "./pages/Orators";
import EventSchedule from "./pages/EventSchedule";
import SponsorshipPackages from "./pages/SponsorshipPackages";
import AboutOralMed from "./pages/About";
import ContactForm from "./pages/Contact";
import RotatingLogos from "./pages/RotatingLogos";
import AbstractSubmission from "./pages/AbstractSubmission";
import BrochureDownload from "./pages/BrochureDownload";
import FAQPage from "./pages/FAQPage";
import ExecutiveMembers from "./pages/Executive_members";
import ChatbotWidget from "./components/Chatbot/ChatbotWidget";
import LiveVisitors from "./components/LiveVisitors";

const SITE_URL = "https://quantumtech.helixconferences.com";

const pageMetadata = {
  "/": {
    title: "QUANTUMTECH-2027 | World Science & Technology Summit",
    description: "Explore QUANTUMTECH-2027, the World Science & Technology Summit connecting researchers, technology professionals and industry leaders.",
  },
  "/executive-panel-members/": {
    title: "Executive Panel | QUANTUMTECH-2027",
    description: "Meet the executive panel members supporting the World Science & Technology Summit, QUANTUMTECH-2027.",
  },
  "/Quantumtech-orators": {
    title: "Speakers & Orators | QUANTUMTECH-2027",
    description: "Discover the speakers and orators contributing expertise to the World Science & Technology Summit, QUANTUMTECH-2027.",
  },
  "/about-Quantumtech-conclave": {
    title: "About the Summit | QUANTUMTECH-2027",
    description: "Learn about the World Science & Technology Summit and its focus on research, technology and innovation.",
  },
  "/Quantumtech-event-schedule": {
    title: "Event Schedule | QUANTUMTECH-2027",
    description: "View the programme and session schedule for the World Science & Technology Summit, QUANTUMTECH-2027.",
  },
  "/venue": {
    title: "Venue & Participation | QUANTUMTECH-2027",
    description: "Find venue and participation information for the World Science & Technology Summit, QUANTUMTECH-2027.",
  },
  "/contact": {
    title: "Contact the Organisers | QUANTUMTECH-2027",
    description: "Contact the Helix Conferences team for enquiries about QUANTUMTECH-2027, participation and event information.",
  },
  "/Quantumtech-conference-tracks/": {
    title: "Conference Tracks | QUANTUMTECH-2027",
    description: "Explore the research and technology themes covered by the World Science & Technology Summit, QUANTUMTECH-2027.",
  },
  "/abstract-submission": {
    title: "Abstract Submission | QUANTUMTECH-2027",
    description: "Submit your research abstract for consideration at the World Science & Technology Summit, QUANTUMTECH-2027.",
  },
  "/brochure-download": {
    title: "Download the Conference Brochure | QUANTUMTECH-2027",
    description: "Request the QUANTUMTECH-2027 conference brochure for event information, programme details and participation.",
  },
  "/faq": {
    title: "Frequently Asked Questions | QUANTUMTECH-2027",
    description: "Find answers to common questions about QUANTUMTECH-2027, including abstracts, sessions, participation and event information.",
  },
  "/event_partners": {
    title: "Sponsorship & Event Partners | QUANTUMTECH-2027",
    description: "Explore sponsorship and event partnership opportunities for the World Science & Technology Summit, QUANTUMTECH-2027.",
  },
};

function RouteMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const metadata = pageMetadata[pathname] || {
      title: "Speakers & Organising Committee | QUANTUMTECH-2027",
      description: "Explore the speakers and organising committee associated with the World Science & Technology Summit, QUANTUMTECH-2027.",
    };
    const canonicalUrl = `${SITE_URL}${pathname === "/" ? "/" : pathname}`;

    document.title = metadata.title;

    const setMeta = (selector, attribute, value, createAttributes) => {
      let element = document.head.querySelector(selector);
      if (!element) {
        element = document.createElement("meta");
        Object.entries(createAttributes).forEach(([key, val]) => element.setAttribute(key, val));
        document.head.appendChild(element);
      }
      element.setAttribute(attribute, value);
    };

    setMeta('meta[name="description"]', "content", metadata.description, { name: "description" });
    setMeta('meta[property="og:title"]', "content", metadata.title, { property: "og:title" });
    setMeta('meta[property="og:description"]', "content", metadata.description, { property: "og:description" });
    setMeta('meta[property="og:url"]', "content", canonicalUrl, { property: "og:url" });
    setMeta('meta[name="twitter:title"]', "content", metadata.title, { name: "twitter:title" });
    setMeta('meta[name="twitter:description"]', "content", metadata.description, { name: "twitter:description" });

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);
  }, [pathname]);

  return null;
}

function App() {
  useEffect(() => {
    const recordVisit = async () => {
      try {
        const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || "https://backend-code-6vqy.onrender.com";
        await fetch(`${API_BASE_URL}/api/record-visit`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "omit",
        });
      } catch (err) {
        console.warn("Could not record visit:", err.message);
      }
    };
    recordVisit();
  }, []);

  const [showMiniNavbar, setShowMiniNavbar] = useState(true);

  useEffect(() => {
    const handleScroll = () => setShowMiniNavbar(window.scrollY < 90);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Router>
      <RouteMetadata />
      <ScrollToTop />
      <QuickLinks />
      <Navbar showMiniNavbar={showMiniNavbar} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/executive-panel-members/" element={<ExecutiveMembers />} />
        <Route path="/Quantumtech-orators" element={<Orators />} />
        <Route path="/about-Quantumtech-conclave" element={<AboutOralMed />} />
        <Route path="/Quantumtech-event-schedule" element={<EventSchedule />} />
        <Route path="/venue" element={<Venue />} />
        <Route path="/contact" element={<ContactForm />} />
        <Route path="/Quantumtech-conference-tracks/" element={<RotatingLogos />} />
        <Route path="/abstract-submission" element={<AbstractSubmission />} />
        <Route path="/brochure-download" element={<BrochureDownload />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/event_partners" element={<SponsorshipPackages />} />
        <Route path="/Quantumtech-orators/:id" element={<OratorDetails />} />
        <Route path="/executive-panel-members/:id" element={<EpmTemplate />} />
      </Routes>
      <ChatbotWidget />
      <LiveVisitors />
      <Footer />
    </Router>
  );
}

export default App;
