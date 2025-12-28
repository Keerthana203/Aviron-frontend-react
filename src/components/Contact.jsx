import { useState, useEffect } from 'react';
import styles from './Contact.module.css';import { useContactStore } from "../store/contactStore";

function Contact() {
  const [formData, setFormData] = useState({
    student_name: '',
    grade: '',
    phone: '',
    email: '',
    curriculum: '',
    message: ''
  });
  const [phoneError, setPhoneError] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);
  const { submitContact, success, loading } = useContactStore();


  // Check if form is valid
  useEffect(() => {
    const valid = 
      formData.student_name.trim() !== '' &&
      formData.grade !== '' &&
      formData.phone.length === 10 &&
      formData.email.trim() !== '' &&
      formData.curriculum !== '';
    
    setIsFormValid(valid);
  }, [formData]);

  useEffect(() => {
    if (success) {
      setShowSuccess(true);

      setFormData({
        student_name: "",
        grade: "",
        phone: "",
        email: "",
        curriculum: "",
        message: "",
      });

      const timer = setTimeout(() => setShowSuccess(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  const handlePhoneChange = (e) => {
    let value = e.target.value.replace(/[^0-9]/g, '');
    if (value.length > 10) value = value.slice(0, 10);
    setFormData({ ...formData, phone: value });
    
    if (phoneError && value.length === 10) {
      setPhoneError('');
    }
  };

  const validatePhone = () => {
    if (formData.phone.length === 0) {
      setPhoneError('');
      return false;
    }
    if (formData.phone.length !== 10) {
      setPhoneError('Please enter a valid 10-digit phone number');
      return false;
    }
    setPhoneError('');
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Frontend validation stays
    if (!isFormValid) return;

    if (formData.phone.length !== 10) {
      setPhoneError("Please enter a valid 10-digit phone number");
      return;
    }

    // Send to backend via service + store
    await submitContact(formData);
  };

  const closeSuccessModal = () => {
    setShowSuccess(false);
  };

  return (
    <section id="contact" className={styles.contactSection}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Get In Touch</h2>
        
        <form className={styles.contactForm} onSubmit={handleSubmit}>
          {/* Student Name */}
          <div className={`${styles.formGroup} ${styles.fullWidth}`}>
            <label htmlFor="studentName">Student Name <span className={styles.required}>*</span></label>
            <input
              type="text"
              id="studentName"
              name="studentName"
              placeholder="Enter student's name"
              value={formData.student_name}
              onChange={(e) => setFormData({ ...formData, student_name: e.target.value })}
              required
            />
          </div>

          <div className={styles.formRow}>
            {/* Grade Dropdown */}
            <div className={styles.formGroup}>
              <label htmlFor="grade">Grade <span className={styles.required}>*</span></label>
              <select
                id="grade"
                name="grade"
                value={formData.grade}
                onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                required
              >
                <option value="">Select Grade</option>
                <option value="1">Grade 1</option>
                <option value="2">Grade 2</option>
                <option value="3">Grade 3</option>
                <option value="4">Grade 4</option>
                <option value="5">Grade 5</option>
                <option value="6">Grade 6</option>
                <option value="7">Grade 7</option>
                <option value="8">Grade 8</option>
                <option value="9">Grade 9</option>
                <option value="10">Grade 10</option>
                <option value="11">Grade 11</option>
                <option value="12">Grade 12</option>
              </select>
            </div>

            {/* Curriculum Dropdown */}
            <div className={styles.formGroup}>
              <label htmlFor="curriculum">Curriculum <span className={styles.required}>*</span></label>
              <select
                id="curriculum"
                name="curriculum"
                value={formData.curriculum}
                onChange={(e) => setFormData({ ...formData, curriculum: e.target.value })}
                required
              >
                <option value="">Select Curriculum</option>
                <option value="CBSE">CBSE</option>
                <option value="ICSE">ICSE</option>
                <option value="State Board">State Board</option>
                <option value="NIOS">NIOS</option>
              </select>
            </div>
          </div>

          <div className={styles.formRow}>
            {/* Phone Number */}
            <div className={`${styles.formGroup} ${phoneError ? styles.error : ''}`}>
              <label htmlFor="phone">Phone Number <span className={styles.required}>*</span></label>
              <div className={styles.phoneInput}>
                <div className={styles.countryCode}>
                  <img 
                    src="https://flagcdn.com/w20/in.png" 
                    alt="India Flag" 
                    className={styles.flagIcon}
                  />
                  <span>+91</span>
                </div>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handlePhoneChange}
                  onBlur={validatePhone}
                  required
                />
              </div>
              {phoneError && <span className={styles.errorMessage}>{phoneError}</span>}
            </div>

            {/* Email */}
            <div className={styles.formGroup}>
              <label htmlFor="email">Email <span className={styles.required}>*</span></label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter email address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
          </div>

          {/* Message (Optional) */}
          <div className={`${styles.formGroup} ${styles.fullWidth}`}>
            <label htmlFor="message">Message <span className={styles.optional}>(Optional)</span></label>
            <textarea
              id="message"
              name="message"
              rows="4"
              placeholder="Enter your message here..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            />
          </div>

          <button 
            type="submit" 
            className={`${styles.btn} ${styles.btnPrimary} ${styles.btnSubmit}`}
            disabled={!isFormValid}
          >
            Send Message
          </button>
        </form>
      </div>

      {/* Success Modal */}
      {showSuccess && (
        <div className={styles.successModal} onClick={closeSuccessModal}>
          <div className={styles.successContent} onClick={(e) => e.stopPropagation()}>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="48" 
              height="48" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="#F8CC1B" 
              strokeWidth="2"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
            <h3>Message Sent!</h3>
            <p>Thank you for contacting us. We'll get back to you soon.</p>
          </div>
        </div>
      )}
    </section>
  );
}

export default Contact;