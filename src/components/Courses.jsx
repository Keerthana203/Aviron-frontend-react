import styles from './Courses.module.css';

function Courses() {
  const courses = [
    {
      id: 1,
      image: '/images/courses/mathematics-bg.jpg',
      title: 'Mathematics For CBSE Class 8-10',
      description: 'CBSE Mathematics for Classes 8 to 10 develops strong problem-solving and reasoning skills through algebra, geometry, mensuration, and data handling concepts.'
    },
    {
      id: 2,
      image: '/images/courses/science-bg.jpg',
      title: 'Science For CBSE Class 8-10',
      description: 'CBSE Science for Classes 8 to 10 covers basic principles of physics, chemistry, and biology, promoting scientific thinking through real-life applications and interactive learning.'
    },
    {
      id: 3,
      image: '/images/courses/tamil-bg.jpg',
      title: 'CBSE 8-10:ஆம் வகுப்பு தமிழ்',
      description: 'பாடத்திட்ட வகுப்பு 8 முதல் 10 வரை தமிழைப்படிக்கும் மாணவர்கள் மொழித் திறமையை மேம்படுத்துகின்றனர், இலக்கியம் புரிந்துகொள்கிறார்கள்.'
    }
  ];

  const handleRegisterClick = (e) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      const headerHeight = 80;
      const targetPosition = contactSection.offsetTop - headerHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="course" className={styles.courseSection}>
      <div className={styles.container}>
        <h2 className={styles.sectionLabel}>Course:</h2>
        <div className={styles.courseGrid}>
          {courses.map((course) => (
            <div key={course.id} className={styles.courseCard}>
              <div className={styles.courseImage}>
                <img 
                  src={course.image} 
                  alt={course.title}
                  onError={(e) => {
                    e.target.style.background = '#f0f0f0';
                  }}
                />
              </div>
              <div className={styles.courseContent}>
                <h3 className={styles.courseTitle}>{course.title}</h3>
                <p className={styles.courseDescription}>{course.description}</p>
                <a 
                  href="#contact" 
                  className={`${styles.btn} ${styles.btnPrimary} ${styles.btnRegister}`}
                  onClick={handleRegisterClick}
                >
                  Register Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Courses;
