import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, BrainCircuit, Network, Library, BarChart3, Target } from 'lucide-react';
import './Skills.css';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  { title: "Programming", icon: <Code2 size={24}/>, skills: ["Python", "C"] },
  { title: "Machine Learning", icon: <BrainCircuit size={24}/>, skills: ["Supervised Learning", "Classification", "Regression", "Feature Engineering"] },
  { title: "Deep Learning", icon: <Network size={24}/>, skills: ["Transformers", "Neural Networks", "CNN"] },
  { title: "Libraries", icon: <Library size={24}/>, skills: ["Scikit-learn", "PyTorch", "TensorFlow", "Pandas", "NumPy"] },
  { title: "Data & Analytics", icon: <BarChart3 size={24}/>, skills: ["Data Cleaning", "EDA", "Statistical Analysis"] },
  { title: "Metrics", icon: <Target size={24}/>, skills: ["Accuracy", "Precision", "Recall", "F1-Score", "ROC-AUC", "MAP@K", "NDCG"] },
];

const Skills = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".skill-card",
        { y: 60, opacity: 0 },
        { 
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power2.out",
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
    <section id="skills" ref={sectionRef} className="skills-section">
      <div className="container">
        <h2 className="section-title text-center">Technical Skills</h2>
        <p className="section-subtitle text-center mx-auto">Comprehensive toolkit for building scalable and robust AI solutions.</p>
        
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-card glass-panel">
              <div className="skill-header">
                <div className="skill-icon">{category.icon}</div>
                <h3 className="skill-title">{category.title}</h3>
              </div>
              <div className="skill-tags">
                {category.skills.map((skill, idx) => (
                  <span key={idx} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
