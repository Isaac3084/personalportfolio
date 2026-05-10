import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

const projectsData = [
  {
    title: "Custom Transformer-Based SLM",
    type: "Deep Learning • PyTorch",
    desc: "Designed and implemented a custom transformer-based Small Language Model from scratch incorporating token embeddings, positional encoding, and multi-head self-attention.",
    points: [
      "Trained on a 1.8M+ token corpus using cross-entropy loss and Adam optimizer.",
      "Implemented attention masking and autoregressive decoding.",
      "Achieved stable loss convergence (final loss: ~1.9) over 10 epochs.",
      "Designed modular training/inference pipeline for reproducible experimentation.",
      "Enabled coherent autoregressive text generation for domain-specific tasks."
    ],
    tech: ["PyTorch", "Transformers", "NLP", "Python"]
  },
  {
    title: "ML-Based Ranking System",
    type: "Machine Learning • Scikit-learn",
    desc: "Developed an intelligent ranking system to score and rank items using supervised learning techniques and extensive feature engineering.",
    points: [
      "Processed and engineered features from 30,000+ records.",
      "Implemented Gradient Boosting and Random Forest models.",
      "Performed thorough cross-validation and hyperparameter tuning.",
      "Achieved NDCG@10 of 0.82 and MAP@10 of 0.76.",
      "Designed structured training/inference workflow to simulate real-world deployment."
    ],
    tech: ["Scikit-Learn", "Gradient Boosting", "Random Forest", "Pandas", "Statistical Analysis"]
  }
];

const Projects = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.project-card').forEach((card) => {
        gsap.fromTo(card,
          { opacity: 0, y: 100 },
          {
            opacity: 1, y: 0, duration: 1, ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="projects-section">
      <div className="container">
        <h2 className="section-title">Featured Work</h2>
        <p className="section-subtitle">A selection of my recent machine learning models and engineering projects.</p>
        
        <div className="projects-list">
          {projectsData.map((project, index) => (
            <div key={index} className="project-card glass-panel">
              <div className="project-header">
                <span className="project-type">{project.type}</span>
                <div className="project-links">
                  <button className="icon-btn"><FaGithub size={20}/></button>
                  <button className="icon-btn"><ExternalLink size={20}/></button>
                </div>
              </div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.desc}</p>
              
              <ul className="project-points">
                {project.points.map((point, idx) => (
                  <li key={idx}><ArrowRight size={16} className="bullet-icon"/> {point}</li>
                ))}
              </ul>
              
              <div className="project-tech">
                {project.tech.map((tech, idx) => (
                  <span key={idx} className="tech-badge">{tech}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
