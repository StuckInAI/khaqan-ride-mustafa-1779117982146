import { Link } from 'react-router-dom';
import { ShieldCheck, MapPin, Phone, Star } from 'lucide-react';
import styles from './SafetySection.module.css';

const safetyFeatures = [
  {
    icon: ShieldCheck,
    title: 'Verified Drivers',
    description: 'All drivers go through rigorous background checks before they can join our platform.',
  },
  {
    icon: MapPin,
    title: 'Live Trip Tracking',
    description: 'Share your trip in real-time with family and friends for added peace of mind.',
  },
  {
    icon: Phone,
    title: '24/7 Emergency Support',
    description: 'One tap to reach our emergency response team whenever you need help.',
  },
  {
    icon: Star,
    title: 'Two-Way Rating',
    description: 'Mutual rating system ensures accountability for both drivers and riders.',
  },
];

export default function SafetySection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Safety First</span>
          <h2 className={styles.title}>Your safety is our priority</h2>
          <p className={styles.subtitle}>
            Every feature we build, every policy we make — it all starts with safety.
          </p>
        </div>

        <div className={styles.grid}>
          {safetyFeatures.map((f, idx) => {
            const Icon = f.icon;
            return (
              <div key={idx} className={styles.card}>
                <div className={styles.iconWrapper}>
                  <Icon size={26} />
                </div>
                <h3 className={styles.cardTitle}>{f.title}</h3>
                <p className={styles.cardDesc}>{f.description}</p>
              </div>
            );
          })}
        </div>

        <div className={styles.cta}>
          <Link to="/safety" className={styles.ctaLink}>
            Learn more about our safety features →
          </Link>
        </div>
      </div>
    </section>
  );
}
