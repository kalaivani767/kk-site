import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import FeaturedProjects from "./components/FeaturedProjects";
import AboutUs from "./components/AboutUs";
import IntroVideo from "./components/IntroVideo";
import Journey from "./components/Journey";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import Location from "./components/Location";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
export default function Page() {
  return (
    <>
      <Navbar  />
<Hero />
<Stats />
<FeaturedProjects />
<AboutUs />
<IntroVideo />
<Journey />
<Process />
<Testimonials />
<Location />
<CTA />
<Footer />
    </>
  );
}