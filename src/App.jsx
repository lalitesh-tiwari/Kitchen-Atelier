import './styles/main.scss';

import Navbar   from './sections/Navbar';
import Hero     from './sections/Hero';
import About    from './sections/About';
import Services from './sections/Services';
import Gallery  from './sections/Gallery';
import Features from './sections/Features';
import Contact  from './sections/Contact';
import Footer   from './sections/Footer';

// ─────────────────────────────────────────────
// APP ROOT
// Add or remove sections here.
// Section order determines page order.
// ─────────────────────────────────────────────
const App = () => {
  return (
    <>
      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Features />
        <Contact />
      </main>

      <Footer />
    </>
  );
};

export default App;
