import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase } from 'lucide-react';
import './Experience.css';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".timeline-item",
        { opacity: 0, x: -50 },
        { 
          opacity: 1, x: 0, duration: 0.8, stagger: 0.2, ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="experience-section">
      <div className="container">
        <h2 className="section-title">Professional Experience</h2>
        
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-dot">
              <Briefcase size={20} />
            </div>
            <div className="timeline-content glass-panel">
              <div className="exp-header">
                <div>
                  <h3 className="exp-role">Freelance AI/ML Developer</h3>
                  <p className="exp-company">Independent</p>
                </div>
                <div className="exp-meta">
                  <span className="exp-location">Remote</span>
                  <span className="exp-date">2024 – Present</span>
                </div>
              </div>
              <ul className="exp-points">
                <li>Developed bespoke machine learning solutions using Python and Scikit-learn for diverse use cases.</li>
                <li>Built end-to-end ML pipelines including preprocessing, feature engineering, and rigorous evaluation.</li>
                <li>Worked directly with structured datasets to train and deploy predictive models.</li>
                <li>Delivered scalable AI solutions independently for various remote clients.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
