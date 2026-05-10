import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Award } from 'lucide-react';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current.children,
        { y: 50, opacity: 0 },
        { 
          y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          }
        }
      );

      gsap.fromTo(".edu-card",
        { y: 50, opacity: 0, scale: 0.95 },
        { 
          y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.2, ease: "power2.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 85%",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="about-section">
      <div className="container">
        <div className="about-grid">
          <div className="about-content" ref={textRef}>
            <h2 className="section-title">About Me</h2>
            <p className="about-text">
              I'm a software engineer focused on machine learning and artificial intelligence. I enjoy building systems from the ground up—whether that's training custom transformer models, designing data pipelines, or writing clean backend code.
            </p>
            <p className="about-text">
              Currently pursuing my B.E. in AI & ML, my focus is on translating mathematical concepts into production-ready software. I thrive on solving complex ranking, classification, and NLP problems using modern frameworks like PyTorch and Scikit-learn.
            </p>
          </div>
          
          <div className="about-credentials" ref={cardsRef}>
            <div className="edu-card glass-panel">
              <div className="card-icon"><GraduationCap size={28} /></div>
              <div className="card-content">
                <h3>B.E. Artificial Intelligence And Machine Learning</h3>
                <h4>S.A. Engineering College, Chennai</h4>
                <p className="date">Sept 2022 - Apr 2026</p>
              </div>
            </div>
            
            <div className="edu-card glass-panel">
              <div className="card-icon"><Award size={28} /></div>
              <div className="card-content">
                <h3>Certifications</h3>
                <h4>Data Structures and Algorithms (DSA)</h4>
                <p className="date">Udemy</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
