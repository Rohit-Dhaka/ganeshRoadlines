import About from "../components/About";
import Clients from "../components/Clients";
import CompanyStats from "../components/CompanyStats";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import Gallery from "../components/Gallery";
import Hero from "../components/Hero";
import Location from "../components/Location";
import Navbar from "../components/Navbar";
import Services from "../components/Services";
import WhyChooseUs from "../components/WhyChooseUs";

const Home = () => {
  return (
    <main>
      <Navbar />
      <Hero />
      <CompanyStats />
      <About />
      <Services />
      <WhyChooseUs />
      <Clients />
      <Gallery />
      <Location />
      <CTA />
      <Footer />
    </main>
  );
};

export default Home;
