import { Link } from 'react-router-dom';
import { DollarSign, Clock, Shield, Smile } from 'lucide-react';
import styles from './DriveWithUs.module.css';

const benefits = [
  {
    icon: DollarSign,
    title: 'Earn More',
    description: 'Competitive earnings with weekly bonuses and incentives.',
  },
  {
    icon: Clock,
    title: 'Flexible Hours',
    description: 'Drive whenever you want. Full-time or part-time — your choice.',
  },
  {
    icon: Shield,
    title: 'Insurance Coverage',
    description: 'Comprehensive insurance for drivers and riders on every trip.',
  },
  {
    icon: Smile,
    title: 'Driver Support',
    description: '24/7 dedicated driver support to help you when you need it.',
  },
];

export default function DriveWithUs() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.textSide}>
          <span className={styles.eyebrow}>Drive With Us</span>
          <h2 className={styles.title}>
            Turn your car into
            <br />
            <span className={styles.highlight}>an income</span>
          </h2>
          <p className={styles.subtitle}>
            Join thousands of drivers who earn flexible income with Khaqan's Rides.
            Set your own schedule and be your own boss.
          </p>

          <div className={styles.benefits}>
            {benefits.map((b, idx) => {
              const Icon = b.icon;
              return (
                <div key={idx} className={styles.benefit}>
                  <div className={styles.benefitIcon}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <div className={styles.benefitTitle}>{b.title}</div>
                    <div className={styles.benefitDesc}>{b.description}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <Link to="/drive" className={styles.ctaBtn}>
            Start Driving Today
          </Link>
        </div>

        <div className={styles.visualSide}>
          <div className={styles.earningsCard}>
            <div className={styles.earningsHeader}>
              <div className={styles.earningsTitle}>This Week's Earnings</div>
              <div className={styles.earningsBadge}>+12%</div>
            </div>
            <div className={styles.earningsAmount}>Rs. 18,500</div>
            <div className={styles.earningsBar}>
              {[65, 80, 55, 90, 70, 85, 75].map((h, i) => (
                <div
                  key={i}
                  className={styles.bar}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className={styles.earningsDays}>
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                <div key={i} className={styles.dayLabel}>{d}</div>
              ))}
            </div>
            <div className={styles.earningsStats}>
              <div className={styles.earningsStat}>
                <div className={styles.earningsStatVal}>42</div>
                <div className={styles.earningsStatLabel}>Trips</div>
              </div>
              <div className={styles.earningsStat}>
                <div className={styles.earningsStatVal}>4.95</div>
                <div className={styles.earningsStatLabel}>Rating</div>
              </div>
              <div className={styles.earningsStat}>
                <div className={styles.earningsStatVal}>98%</div>
                <div className={styles.earningsStatLabel}>Accept Rate</div>
              </div>
            </div>
          </div>
          <div className={styles.driverBadge}>
            <span>🏆</span>
            <div>
              <div className={styles.driverBadgeTitle}>Top Driver</div>
              <div className={styles.driverBadgeSub}>This month</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
