import Header from './components/header/Header';
import Hero from './components/sections/Hero';
import Projects from './components/sections/Projects';
import AboutMe from './components/sections/AboutMe';
import Contact from './components/sections/Contact';
import Footer from './components/footer/Footer';

export default function Page() {
  return (
    <div>
      <Header />
      {/* メインコンテンツ */}
      <Hero />
      <Projects />
      <AboutMe/>
      <Contact />
      <Footer />
    </div>
  );
}