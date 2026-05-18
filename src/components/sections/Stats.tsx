import styles from './Stats.module.css';

const stats = [
  { value: '10M+', label: 'Happy Riders' },
  { value: '500K+', label: 'Active Drivers' },
  { value: '50+', label: 'Cities Covered' },
  { value: '4.9★', label: 'Average Rating' },
];

export default function Stats() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {stats.map((stat, idx) => (
          <div key={idx} className={styles.statItem}>
            <div className={styles.value}>{stat.value}</div>
            <div className={styles.label}>{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
