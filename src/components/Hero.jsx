import styles from './Hero.module.css';

function Hero() {
  const handleLearnMore = (e) => {
    e.preventDefault();
    const courseSection = document.getElementById('course');
    if (courseSection) {
      const headerHeight = 80;
      const targetPosition = courseSection.offsetTop - headerHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className={styles.heroSection}>
      <div className={styles.container}>
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <h1 className={styles.heroTitle}>
              Excel in Your <span className={styles.highlight}>Academics</span> with Expert Guidance
            </h1>
            <p className={styles.heroDescription}>
              We provide personalized tutoring for CBSE students across all subjects. From concept clarity to exam preparation, we help students build confidence, deepen understanding, and achieve academic excellence.
            </p>
            <a href="#course" className={`${styles.btn} ${styles.btnPrimary}`} onClick={handleLearnMore}>
              Learn More...
            </a>
          </div>
          <div className={styles.heroImage}>
            <div className={styles.heroImageWrapper}>
              <img 
                src="/images/hero/hero-student.png" 
                alt="Student with backpack" 
                className={styles.studentImg}
                onError={(e) => {
                  e.target.style.background = '#FFF7D7';
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
