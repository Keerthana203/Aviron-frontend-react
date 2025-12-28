import styles from './Footer.module.css';

function Footer() {
  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      const headerHeight = 40;
      const targetPosition = element.offsetTop - headerHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerContent}>
          {/* Brand Section */}
          <div className={styles.footerBrand}>
            <a href="#home" className={styles.footerLogo} onClick={(e) => handleNavClick(e, 'home')}>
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
            
            <p className={styles.footerDescription}>
              Aviron Learning provides personalized tutoring for CBSE students. Our mission is to build confidence and understanding through customized, concept-focused lessons delivered online and offline. We are committed to helping students excel with transparent progress tracking and a supportive learning environment.
            </p>
            
            <div className={styles.socialLinks}>
              <a href="#" className={styles.socialLink} aria-label="Facebook">
                <img 
                  src="/icons/facebook.svg" 
                  alt="Facebook"
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"><rect width="20" height="20" fill="%23000"/></svg>';
                  }}
                />
              </a>
              <a href="#" className={styles.socialLink} aria-label="Instagram">
                <img 
                  src="/icons/instagram.svg" 
                  alt="Instagram"
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"><rect width="20" height="20" fill="%23000"/></svg>';
                  }}
                />
              </a>
              <a href="#" className={styles.socialLink} aria-label="YouTube">
                <img 
                  src="/icons/youtube.svg" 
                  alt="YouTube"
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"><rect width="20" height="20" fill="%23000"/></svg>';
                  }}
                />
              </a>
            </div>
          </div>

          {/* Links Section */}
          <div className={styles.footerLinks}>
            {/* Course Links */}
            <div className={styles.footerColumn}>
              <h4 className={styles.footerHeading}>Course</h4>
              <ul className={styles.footerList}>
                <li><a href="#contact" onClick={(e) => handleNavClick(e, 'contact')}>Class 6-10 Maths</a></li>
                <li><a href="#contact" onClick={(e) => handleNavClick(e, 'contact')}>Class 6-10 Science</a></li>
                <li><a href="#contact" onClick={(e) => handleNavClick(e, 'contact')}>Class 6-10 Tamil</a></li>
                <li><a href="#contact" onClick={(e) => handleNavClick(e, 'contact')}>Class 6-10 All Subject</a></li>
              </ul>
            </div>

            {/* Quick Links */}
            <div className={styles.footerColumn}>
              <h4 className={styles.footerHeading}>Quick Links</h4>
              <ul className={styles.footerList}>
                <li><a href="#home" onClick={(e) => handleNavClick(e, 'home')}>Home</a></li>
                <li><a href="#course" onClick={(e) => handleNavClick(e, 'course')}>Course</a></li>
                <li><a href="#features" onClick={(e) => handleNavClick(e, 'features')}>Features</a></li>
                <li><a href="#about" onClick={(e) => handleNavClick(e, 'about')}>About</a></li>
                <li><a href="#testimonials" onClick={(e) => handleNavClick(e, 'testimonials')}>Testimonials</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className={styles.footerColumn}>
              <h4 className={styles.footerHeading}>Contact Us</h4>
              <ul className={styles.footerContact}>
                <li>
                  <img 
                    src="/icons/location.svg" 
                    alt="Location" 
                    className={styles.contactIcon}
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18"><rect width="18" height="18" fill="%23F8CC1B"/></svg>';
                    }}
                  />
                  <span>8/31, Vembuliamman Koil St, Annai Nagar, KK Nagar West, K. K. Nagar, Chennai, Tamil Nadu 600078</span>
                </li>
                <li>
                  <img 
                    src="/icons/phone.svg" 
                    alt="Phone" 
                    className={styles.contactIcon}
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18"><rect width="18" height="18" fill="%23F8CC1B"/></svg>';
                    }}
                  />
                  <span>+91 98400 57042<br />+91 96006 11500</span>
                </li>
                <li>
                  <img 
                    src="/icons/email.svg" 
                    alt="Email" 
                    className={styles.contactIcon}
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18"><rect width="18" height="18" fill="%23F8CC1B"/></svg>';
                    }}
                  />
                  <span>avironlearning@gmail.com</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p className={styles.copyright}>© 2025 Aviron Learning. All rights reserved.</p>
          <p className={styles.keywords}>
            Keywords: CBSE Maths Tuition Chennai | Class 10 Maths Tutor Tamil | Online Tuition Chennai Parents | KK Nagar Mathematics Coaching
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
