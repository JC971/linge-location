import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__wave">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="footer__content">
        <div className="container">
          <div className="footer__grid">
            {/* Brand Column */}
            <div className="footer__brand">
              <Link to="/" className="footer__logo">
                <span className="footer__logo-icon">◊</span>
                <span className="footer__logo-text">LingeLocation</span>
              </Link>
              <p className="footer__tagline">
                Du linge de maison de qualité, livré chez vous pour vos locations saisonnières et événements.
              </p>
              <div className="footer__social">
                <a href="#" className="footer__social-link" aria-label="Facebook">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                  </svg>
                </a>
                <a href="#" className="footer__social-link" aria-label="Instagram">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a href="#" className="footer__social-link" aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Navigation Columns */}
            <div className="footer__nav-group">
              <h4 className="footer__nav-title">Nos Packs</h4>
              <nav className="footer__nav">
                <Link to="/packs/linge-de-lit">Linge de Lit</Link>
                <Link to="/packs/salle-de-bain">Salle de Bain</Link>
                <Link to="/packs/cuisine">Cuisine</Link>
              </nav>
            </div>

            <div className="footer__nav-group">
              <h4 className="footer__nav-title">Informations</h4>
              <nav className="footer__nav">
                <Link to="/how-it-works">Comment ça marche</Link>
                <Link to="/faq">Questions fréquentes</Link>
                <Link to="/delivery">Livraison & Retour</Link>
                <Link to="/pro">Espace Pro</Link>
              </nav>
            </div>

            <div className="footer__nav-group">
              <h4 className="footer__nav-title">Contact</h4>
              <nav className="footer__nav">
                <a href="mailto:contact@lingelocation.fr">contact@lingelocation.fr</a>
                <a href="tel:+33123456789">01 23 45 67 89</a>
                <span>Du lundi au vendredi<br />9h - 18h</span>
              </nav>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="footer__bottom">
            <p className="footer__copyright">
              © {currentYear} LingeLocation. Tous droits réservés.
            </p>
            <nav className="footer__legal">
              <Link to="/mentions-legales">Mentions légales</Link>
              <Link to="/cgv">CGV</Link>
              <Link to="/privacy">Politique de confidentialité</Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;