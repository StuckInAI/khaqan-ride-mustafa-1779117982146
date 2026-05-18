import styles from './Cities.module.css';

const cities = [
  { name: 'Karachi', emoji: '🏙️', rides: '3.2M+ rides' },
  { name: 'Lahore', emoji: '🕌', rides: '2.8M+ rides' },
  { name: 'Islamabad', emoji: '🏛️', rides: '1.5M+ rides' },
  { name: 'Rawalpindi', emoji: '🌆', rides: '1.2M+ rides' },
  { name: 'Faisalabad', emoji: '🏭', rides: '900K+ rides' },
  { name: 'Multan', emoji: '🌹', rides: '750K+ rides' },
  { name: 'Peshawar', emoji: '🏔️', rides: '600K+ rides' },
  { name: 'Quetta', emoji: '🌄', rides: '400K+ rides' },
];

export default function Cities() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Coverage</span>
          <h2 className={styles.title}>Available in 50+ cities</h2>
          <p className={styles.subtitle}>
            From major metros to smaller cities, Khaqan's Rides is expanding across Pakistan.
          </p>
        </div>

        <div className={styles.grid}>
          {cities.map((city, idx) => (
            <div key={idx} className={styles.cityCard}>
              <div className={styles.cityEmoji}>{city.emoji}</div>
              <div className={styles.cityName}>{city.name}</div>
              <div className={styles.cityRides}>{city.rides}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
