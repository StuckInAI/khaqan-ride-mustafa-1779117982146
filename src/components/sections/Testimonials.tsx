import { Star } from 'lucide-react';
import styles from './Testimonials.module.css';

const testimonials = [
  {
    name: 'Ayesha Khan',
    role: 'Daily Commuter, Karachi',
    text: 'Khaqan\'s Rides is my go-to app every single day. The drivers are professional, the prices are fair, and the app is super easy to use. Never going back to rickshaws!',
    rating: 5,
    initials: 'AK',
    color: '#00a651',
  },
  {
    name: 'Muhammad Bilal',
    role: 'Business Owner, Lahore',
    text: 'The corporate rides service is a game changer for our team. We use it for all our business travel now. Reliable, professional, and cost-effective.',
    rating: 5,
    initials: 'MB',
    color: '#3b82f6',
  },
  {
    name: 'Sara Ahmed',
    role: 'University Student, Islamabad',
    text: 'KRH Bike is amazing for getting to class without getting stuck in traffic. Super affordable and always on time. The safety features give my parents peace of mind too!',
    rating: 5,
    initials: 'SA',
    color: '#8b5cf6',
  },
  {
    name: 'Usman Tariq',
    role: 'Freelancer, Rawalpindi',
    text: 'The scheduled ride feature is brilliant. I book it the night before and my ride is always there on time. Khaqan\'s Rides has changed how I travel.',
    rating: 5,
    initials: 'UT',
    color: '#f59e0b',
  },
];

export default function Testimonials() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Testimonials</span>
          <h2 className={styles.title}>What our riders say</h2>
          <p className={styles.subtitle}>
            Millions of satisfied customers trust Khaqan's Rides every day for their commute.
          </p>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t, idx) => (
            <div key={idx} className={styles.card}>
              <div className={styles.stars}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={16} fill="#f59e0b" color="#f59e0b" />
                ))}
              </div>
              <p className={styles.quote}>&ldquo;{t.text}&rdquo;</p>
              <div className={styles.author}>
                <div
                  className={styles.avatar}
                  style={{ background: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={styles.role}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
