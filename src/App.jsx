import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Products from './components/sections/Products';
import WhyChooseUs from './components/sections/WhyChooseUs';
import Impact from './components/sections/Impact';
import Partners from './components/sections/Partners';
import Resources from './components/sections/Resources';
import Team from './components/sections/Team';
import Contact from './components/sections/Contact';
import BackToTop from './components/ui/BackToTop';
import ScrollReveal from './components/ui/ScrollReveal';

import './styles/index.css';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <ScrollReveal>
          <About />
        </ScrollReveal>
        <ScrollReveal>
          <Products />
        </ScrollReveal>
        <ScrollReveal>
          <WhyChooseUs />
        </ScrollReveal>
        <ScrollReveal>
          <Impact />
        </ScrollReveal>
        <ScrollReveal>
          <Partners />
        </ScrollReveal>
        <ScrollReveal>
          <Resources />
        </ScrollReveal>
        <ScrollReveal>
          <Team />
        </ScrollReveal>
        <ScrollReveal>
          <Contact />
        </ScrollReveal>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
