import styles from './Features.module.css';

function Features() {
  const features = [
    {
      id: 1,
      icon: '/icons/conceptual-clarity.svg',
      title: 'Conceptual Clarity:',
      description: 'Deep understanding of Subject fundamentals with real-world applications.'
    },
    {
      id: 2,
      icon: '/icons/flexible-learning.svg',
      title: 'Flexible Learning:',
      description: 'Online, Offline & Hybrid classes to suit your schedule.'
    },
    {
      id: 3,
      icon: '/icons/exam-strategies.svg',
      title: 'Exam Strategies:',
      description: 'Proven techniques to score 95+ in CBSE board exams.'
    },
    {
      id: 4,
      icon: '/icons/free-worksheets.svg',
      title: 'Free Worksheets:',
      description: 'Chapter-wise practice materials and formula sheets.'
    },
    {
      id: 5,
      icon: '/icons/free-demo.svg',
      title: '3-Day Free Demo:',
      description: 'Try before you commit - no obligations.'
    }
  ];

  return (
    <section id="features" className={styles.featuresSection}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Why Choose Aviron Learning?</h2>
        <div className={styles.featuresContent}>
          <div className={styles.featuresImage}>
            <div className={styles.deerLogoWrapper}>
              <img 
                src="/images/features/deer-icon.jpg" 
                alt="Aviron Deer Logo"
                onError={(e) => {
                  e.target.style.background = '#f0f0f0';
                }}
              />
            </div>
          </div>
          <div className={styles.featuresList}>
            {features.map((feature) => (
              <div key={feature.id} className={styles.featureItem}>
                <div className={styles.featureIcon}>
                  <img 
                    src={feature.icon} 
                    alt={feature.title}
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"><rect width="24" height="24" fill="%23F8CC1B"/></svg>';
                    }}
                  />
                </div>
                <div className={styles.featureText}>
                  <strong>{feature.title}</strong> {feature.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Features;
