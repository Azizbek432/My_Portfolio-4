import Header from './Components/header/header';
import About from './Components/about/about';
import Skills from './Components/skills/skills';
import Projects from './Components/projects/projects';
import Contact from './Components/contact/contact';
import Footer from './Components/footer/footer'; 
import './App.css';

function App() {
  return (
    <div className="portfolio-wrapper">
      <Header />
      <main className="container">
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main> 
      <Footer /> 
    </div>
  );
}

export default App;