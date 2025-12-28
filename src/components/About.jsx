import styles from './About.module.css';

function About() {
  return (
    <section id="about" className={styles.aboutSection}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>About Us</h2>
        <p className={styles.aboutText}>
          Aviron Learning provides personalized tutoring for CBSE students in Classes 6-10 across all key subjects. Our mission is to build confidence and understanding through customized, concept-focused lessons delivered online and offline. We are committed to helping students excel with transparent progress tracking and a supportive learning environment.
        </p>
      </div>
    </section>
  );
}

export default About;
