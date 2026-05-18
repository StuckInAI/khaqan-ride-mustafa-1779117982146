import styles from './AppDownload.module.css';

export default function AppDownload() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>Get the App</span>
          <h2 className={styles.title}>
            Ride smarter with
            <br />
            Khaqan's Rides app
          </h2>
          <p className={styles.subtitle}>
            Download the app and get your first ride free! Available on iOS and Android.
          </p>

          <div className={styles.features}>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>🔔</span>
              <span>Real-time ride tracking</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>💳</span>
              <span>Multiple payment options</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>🛡️</span>
              <span>24/7 safety support</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>⭐</span>
              <span>Rate your experience</span>
            </div>
          </div>

          <div className={styles.downloadBtns}>
            <a href="#" className={styles.storeBadge}>
              <span className={styles.storeBadgeIcon}>🍎</span>
              <div>
                <div className={styles.storeBadgeSmall}>Download on the</div>
                <div className={styles.storeBadgeBig}>App Store</div>
              </div>
            </a>
            <a href="#" className={styles.storeBadge}>
              <span className={styles.storeBadgeIcon}>▶</span>
              <div>
                <div className={styles.storeBadgeSmall}>Get it on</div>
                <div className={styles.storeBadgeBig}>Google Play</div>
              </div>
            </a>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.bigPhone}>
            <div className={styles.bigPhoneMock}>
              <div className={styles.bigPhoneScreen}>
                <div className={styles.appUi}>
                  <div className={styles.appHeader}>
                    <div className={styles.appHeaderText}>Good morning! 👋</div>
                    <div className={styles.appHeaderSub}>Where to today?</div>
                  </div>
                  <div className={styles.appSearch}>
                    <div className={styles.appSearchDot} />
                    <div className={styles.appSearchText}>Enter destination...</div>
                  </div>
                  <div className={styles.appRideOptions}>
                    <div className={styles.appRideOption}>
                      <div className={styles.appRideEmoji}>🚗</div>
                      <div className={styles.appRideLabel}>Go</div>
                    </div>
                    <div className={`${styles.appRideOption} ${styles.active}`}>
                      <div className={styles.appRideEmoji}>🏎️</div>
                      <div className={styles.appRideLabel}>Comfort</div>
                    </div>
                    <div className={styles.appRideOption}>
                      <div className={styles.appRideEmoji}>🏍️</div>
                      <div className={styles.appRideLabel}>Bike</div>
                    </div>
                  </div>
                  <div className={styles.appMap}>
                    <div className={styles.appMapGrid} />
                    <div className={styles.appMapCar}>🚗</div>
                  </div>
                  <div className={styles.appBookBtn}>Book Now - Rs. 350</div>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.glow} />
        </div>
      </div>
    </section>
  );
}
