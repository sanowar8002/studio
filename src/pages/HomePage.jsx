import Hero from '../components/Hero';
import Blog from '../components/Blog';
import Gallery from '../components/Gallery';
import Packages from '../components/Packages';
import About from '../components/About';
import Contact from '../components/Contact';

const HomePage = () => {
  return (
    <main className="pt-20">
      <Hero />
      <Blog />
      <Gallery />
      <Packages />
      <About />
      <Contact />
    </main>
  );
};

export default HomePage;