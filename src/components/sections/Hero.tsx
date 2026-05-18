import { useState } from 'react';
import { MapPin, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './Hero.module.css';

export default function Hero() {
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');

  return (
    <section className={styles.hero}>
      <div className={styles.bg}>
        <div className={styles.bgOverlay} />
        <div className={styles.bgPattern} />
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.badge}>🇵🇰 Pakistan's #1 Ride Hailing App</div>
          <h1 className={styles.heading}>
            Your Ride,
            <br />
            <span className={styles.highlight}>Your Way</span>
          </h1>
          <p className={styles.subheading}>
            Safe, affordable, and reliable rides at your fingertips.
            Available 24/7 across major cities in Pakistan.
          </p>

          <div className={styles.bookingCard}>
            <h3 className={styles.cardTitle}>Where to?</h3>
            <div className={styles.inputGroup}>
              <div className={styles.inputWrapper}>
                <div className={styles.dotGreen} />
                <input
                  type="text"
                  placeholder="Pickup location"
                  value={pickup}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPickup(e.target.value)}
                  className={styles.input}
                />
              </div>
              <div className={styles.divider} />
              <div className={styles.inputWrapper}>
                <MapPin size={16} className={styles.inputIcon} />
                <input
                  type="text"
                  placeholder="Drop-off location"
                  value={dropoff}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDropoff(e.target.value)}
                  className={styles.input}
                />
              </div>
            </div>
            <Link to="/ride" className={styles.searchBtn}>
              <Search size={18} />
              Search Rides
            </Link>
          </div>

          <div className={styles.appLinks}>
            <span className={styles.appLinksText}>Download the app:</span>
            <a href="#" className={styles.appBadge}>
              <span className={styles.appBadgeIcon}>🍎</span>
              <div>
                <div className={styles.appBadgeSmall}>Download on the</div>
                <div className={styles.appBadgeBig}>App Store</div>
              </div>
            </a>
            <a href="#" className={styles.appBadge}>
              <span className={styles.appBadgeIcon}>▶</span>
              <div>
                <div className={styles.appBadgeSmall}>Get it on</div>
                <div className={styles.appBadgeBig}>Google Play</div>
              </div>
            </a>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.phoneFrame}>
            <div className={styles.phoneMock}>
              <div className={styles.phoneScreen}>
                <div className={styles.mapMock}>
                  <div className={styles.mapGrid} />
                  <div className={styles.mapRoad} />
                  <div className={styles.mapRoadV} />
                  <div className={styles.carPin}>
                    <div className={styles.carPinInner}>🚗</div>
                  </div>
                  <div className={styles.destPin}>
                    <div className={styles.destPinInner}>📍</div>
                  </div>
                </div>
                <div className={styles.rideInfo}>
                  <div className={styles.rideInfoRow}>
                    <div className={styles.driverAvatar}>K</div>
                    <div>
                      <div className={styles.driverName}>Khaqan A.</div>
                      <div className={styles.driverRating}>⭐ 4.9 · 2 min away</div>
                    </div>
                    <div className={styles.ridePrice}>Rs. 350</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.floatingCard1}>
            <span className={styles.floatingEmoji}>✅</span>
            <div>
              <div className={styles.floatingTitle}>Ride Confirmed!</div>
              <div className={styles.floatingSubtitle}>Driver en route · 2 min</div>
            </div>
          </div>

          <div className={styles.floatingCard2}>
            <span className={styles.floatingEmoji}>⭐</span>
            <div>
              <div className={styles.floatingTitle}>Top Rated</div>
              <div className={styles.floatingSubtitle}>4.9/5 avg rating</div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.wave}>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
