import styles from './HowItWorks.module.css';

const steps = [
  {
    step: '01',
    title: 'Open the App',
    description: 'Download the Khaqan's Rides app and open it on your phone.',
    emoji: '📱',
  },
  {
    step: '02',
    title: 'Enter Destination',
    description: 'Set your pickup location and destination — it\'s quick and easy.',
    emoji: '📍',
  },
  {
    step: '03',
    title: 'Choose Your Ride',
    description: 'Pick from a range of ride options and see the price upfront.',
    emoji: '🚗',
  },
  {
    step: '04',
    title: 'Enjoy the Ride',
    description: 'Your driver arrives in minutes. Track in real-time and pay digitally.',
    emoji: '✨',
  },
];

export default function HowItWorks() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>How It Works</span>
          <h2 className={styles.title}>Get a ride in 4 easy steps</h2>
          <p className={styles.subtitle}>
            Booking a ride is simple. Just a few taps and your driver will be on the way.
          </p>
        </div>

        <div className={styles.steps}>
          {steps.map((s, idx) => (
            <div key={idx} className={styles.stepItem}>
              <div className={styles.stepEmoji}>{s.emoji}</div>
              <div className={styles.stepNum}>{s.step}</div>
              <h3 className={styles.stepTitle}>{s.title}</h3>
              <p className={styles.stepDesc}>{s.description}</p>
              {idx < steps.length - 1 && (
                <div className={styles.connector} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
