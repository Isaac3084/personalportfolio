import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { TextPlugin } from 'gsap/TextPlugin';
import { ChevronDown } from 'lucide-react';
import './Hero.css';

gsap.registerPlugin(TextPlugin);

const Hero = () => {
  const containerRef = useRef(null);
  const text1Ref = useRef(null);
  const text2Ref = useRef(null);
  const cursorRef = useRef(null);
  const descRef = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();
    
    // Blinking cursor
    gsap.to(cursorRef.current, {
      opacity: 0,
      ease: "power2.inOut",
      repeat: -1,
      yoyo: true,
      duration: 0.6
    });

    tl.fromTo(text1Ref.current,
      { y: 100, opacity: 0, rotateX: -90 },
      { y: 0, opacity: 1, rotateX: 0, duration: 1.2, ease: "power4.out", delay: 0.2 }
    )
    .to(text2Ref.current, {
      duration: 2,
      text: {
        value: "AI/ML Engineer & Neural Architect",
        delimiter: ""
      },
      ease: "none"
    }, "-=0.2")
    .fromTo(descRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
      "-=0.5"
    )
    .fromTo(btnRef.current,
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.7)" },
      "-=0.4"
    );

    // Parallax effect on scroll
    gsap.to(containerRef.current, {
      yPercent: 30,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

  }, []);

  return (
    <section id="home" className="hero-section" ref={containerRef}>
      <div className="container hero-container">
        <div className="hero-content">
          <div className="title-wrapper">
            <h1 ref={text1Ref} className="hero-title">ISAAC K M</h1>
          </div>
          <div className="subtitle-wrapper">
            <h2 className="hero-subtitle">
              <span ref={text2Ref}></span>
              <span ref={cursorRef} className="typing-cursor">|</span>
            </h2>
          </div>
          <p ref={descRef} className="hero-desc">
            I write code that works. I specialize in building reliable backend infrastructure and integrating practical machine learning models to solve real problems.
          </p>
          <div ref={btnRef} className="hero-actions">
            <a href="#projects" className="primary-btn">See my work</a>
            <a href="mailto:isaacsam837@gmail.com" className="secondary-btn">Let's talk</a>
          </div>
        </div>
        
        <div className="scroll-indicator">
          <ChevronDown className="bounce" size={32} strokeWidth={1} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
