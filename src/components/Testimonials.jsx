import { useState, useEffect, useRef } from 'react';
import styles from './Testimonials.module.css';

function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [isPaused, setIsPaused] = useState(false);
  const carouselRef = useRef(null);

  // Load testimonials from JSON
  useEffect(() => {
    fetch('/data/testimonials.json')
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0) {
          setTestimonials(data);
        } else {
          loadDefaultTestimonials();
        }
      })
      .catch(err => {
        console.error('Error loading testimonials:', err);
        loadDefaultTestimonials();
      });
  }, []);

  const loadDefaultTestimonials = () => {
    setTestimonials([
      { id: 1, name: "Parent 1", text: "Great tutoring service! Highly recommended." },
      { id: 2, name: "Parent 2", text: "My child's grades improved significantly." },
      { id: 3, name: "Parent 3", text: "Excellent teachers and flexible schedule." }
    ]);
  };

  // Update cards per view on resize
  useEffect(() => {
    const updateCardsPerView = () => {
      const width = window.innerWidth;
      if (width <= 768) {
        setCardsPerView(1);
      } else if (width <= 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };

    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  // Auto-slide
  useEffect(() => {
    if (isPaused || testimonials.length === 0) return;

    const totalSlides = Math.ceil(testimonials.length / cardsPerView);
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % totalSlides);
    }, 3000);

    return () => clearInterval(interval);
  }, [isPaused, testimonials.length, cardsPerView]);

  // Touch/swipe support
  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    let touchStartX = 0;
    let touchEndX = 0;

    const handleTouchStart = (e) => {
      touchStartX = e.touches[0].clientX;
      setIsPaused(true);
    };

    const handleTouchEnd = (e) => {
      touchEndX = e.changedTouches[0].clientX;
      handleSwipe();
      setIsPaused(false);
    };

    const handleSwipe = () => {
      const diff = touchStartX - touchEndX;
      const threshold = 50;

      if (Math.abs(diff) > threshold) {
        if (diff > 0) {
          // Swipe left - next
          nextSlide();
        } else {
          // Swipe right - prev
          prevSlide();
        }
      }
    };

    carousel.addEventListener('touchstart', handleTouchStart);
    carousel.addEventListener('touchend', handleTouchEnd);

    return () => {
      carousel.removeEventListener('touchstart', handleTouchStart);
      carousel.removeEventListener('touchend', handleTouchEnd);
    };
  }, [testimonials.length, cardsPerView]);

  const totalSlides = Math.ceil(testimonials.length / cardsPerView);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + totalSlides) % totalSlides);
  };

  const translateX = currentSlide * 100;

  return (
    <section id="testimonials" className={styles.testimonialsSection}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>What Parents Say</h2>
        
        <div 
          className={styles.carouselContainer}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          ref={carouselRef}
        >
          <div 
            className={styles.carousel}
            style={{ 
              transform: `translateX(-${translateX}%)`,
              gridTemplateColumns: `repeat(${testimonials.length}, ${100 / cardsPerView}%)`
            }}
          >
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className={styles.testimonialCard}>
                <p className={styles.testimonialText}>"{testimonial.text}"</p>
                <p className={styles.testimonialAuthor}>- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.carouselDots}>
          {Array.from({ length: totalSlides }).map((_, index) => (
            <button
              key={index}
              className={`${styles.dot} ${index === currentSlide ? styles.active : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
