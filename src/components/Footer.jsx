import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <h2 className="footer-logo">ISAAC K M</h2>
            <p className="footer-tagline">AI/ML Engineer specializing in robust, scalable intelligence.</p>
          </div>
          
          <div className="footer-socials">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="social-link">
              <FaGithub size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-link">
              <FaLinkedin size={20} />
            </a>
            <a href="mailto:isaacsam837@gmail.com" className="social-link">
              <Mail size={20} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-link">
              <FaTwitter size={20} />
            </a>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Isaac K M. All rights reserved.</p>
          <div className="footer-links">
            <a href="#home">Back to Top</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
