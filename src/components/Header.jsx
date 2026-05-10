import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './Header.css';

const Header = () => {
  const headerRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(headerRef.current, 
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
    );
  }, []);

  return (
    <header className="header glass-panel" ref={headerRef}>
      <div className="header-container">
        <a href="#home" className="logo">ISAAC</a>
        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
        </nav>
        <a href="mailto:isaacsam837@gmail.com" className="contact-btn">Get in Touch</a>
      </div>
    </header>
  );
};

export default Header;
