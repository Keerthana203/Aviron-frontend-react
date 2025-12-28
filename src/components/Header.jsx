import { useState, useEffect } from 'react';
import styles from './Header.module.css';

function Header() {
  const [activeLink, setActiveLink] = useState('home');
  const [headerTopPadding, setHeaderTopPadding] = useState(20);

  // Handle scroll - reduce header padding
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      // Reduce padding from 20px to 0px over first 200px of scroll
      const newPadding = Math.max(0, 20 - (scrollY / 200) * 20);
      setHeaderTopPadding(newPadding);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle scroll - update active link
  useEffect(() => {
    const handleScrollSpy = () => {
      const sections = ['home', 'course', 'features', 'about', 'testimonials'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveLink(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollSpy);
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      const headerHeight = 74; // Collapsed header height
      const extraOffset = -60; // Adjust this value: increase to scroll less, decrease to scroll more
      const targetPosition = element.offsetTop - headerHeight - extraOffset;
      
      window.scrollTo({
        top: Math.max(0, targetPosition),
        behavior: 'smooth'
      });
      setActiveLink(sectionId);
    }
  };

  return (
    <div className={styles.headerWrapper} style={{ paddingTop: `${headerTopPadding}px` }}>
      <header className={styles.header} id="header">
        <div className={styles.headerContainer}>
          <a href="#home" className={styles.logo} onClick={(e) => handleNavClick(e, 'home')}>
            <img 
              src="/images/logo/aviron-logo.svg" 
              alt="Aviron Learning Logo" 
              className={styles.logoImg}
              onError={(e) => {
                e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="%23F8CC1B"/><text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="%23000" font-size="12">LOGO</text></svg>';
              }}
            />
            <div className={styles.logoText}>
              <span className={styles.logoTitle}>AVIRON</span>
              <span className={styles.logoSubtitle}>LEARNING</span>
            </div>
          </a>
          
          <nav className={styles.nav}>
            <ul className={styles.navList}>
              <li>
                <a 
                  href="#home" 
                  className={`${styles.navLink} ${activeLink === 'home' ? styles.active : ''}`}
                  onClick={(e) => handleNavClick(e, 'home')}
                >
                  Home
                </a>
              </li>
              <li>
                <a 
                  href="#course" 
                  className={`${styles.navLink} ${activeLink === 'course' ? styles.active : ''}`}
                  onClick={(e) => handleNavClick(e, 'course')}
                >
                  Course
                </a>
              </li>
              <li>
                <a 
                  href="#features" 
                  className={`${styles.navLink} ${activeLink === 'features' ? styles.active : ''}`}
                  onClick={(e) => handleNavClick(e, 'features')}
                >
                  Features
                </a>
              </li>
              <li>
                <a 
                  href="#about" 
                  className={`${styles.navLink} ${activeLink === 'about' ? styles.active : ''}`}
                  onClick={(e) => handleNavClick(e, 'about')}
                >
                  About
                </a>
              </li>
              <li>
                <a 
                  href="#testimonials" 
                  className={`${styles.navLink} ${activeLink === 'testimonials' ? styles.active : ''}`}
                  onClick={(e) => handleNavClick(e, 'testimonials')}
                >
                  Testimonials
                </a>
              </li>
            </ul>
          </nav>
          
          <a 
            href="#contact" 
            className={`${styles.btn} ${styles.btnPrimary} ${styles.headerCta}`}
            onClick={(e) => handleNavClick(e, 'contact')}
          >
            Contact Us
          </a>
        </div>
      </header>
    </div>
  );
}

export default Header;