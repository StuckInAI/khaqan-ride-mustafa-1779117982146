import { Link } from 'react-router-dom';
import { Car, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link to="/" className={styles.logo}>
              <div className={styles.logoIcon}>
                <Car size={22} color="white" />
              </div>
              <span className={styles.logoText}>Khaqan's Rides</span>
            </Link>
            <p className={styles.tagline}>
              Your trusted ride hailing service. Safe, affordable, and reliable rides across Pakistan.
            </p>
            <div className={styles.socials}>
              <a href="#" aria-label="Facebook" className={styles.socialLink}><Facebook size={18} /></a>
              <a href="#" aria-label="Twitter" className={styles.socialLink}><Twitter size={18} /></a>
              <a href="#" aria-label="Instagram" className={styles.socialLink}><Instagram size={18} /></a>
              <a href="#" aria-label="LinkedIn" className={styles.socialLink}><Linkedin size={18} /></a>
            </div>
          </div>

          <div className={styles.linksGroup}>
            <h4 className={styles.groupTitle}>Services</h4>
            <ul className={styles.linkList}>
              <li><Link to="/ride" className={styles.footerLink}>Book a Ride</Link></li>
              <li><Link to="/ride" className={styles.footerLink}>Scheduled Rides</Link></li>
              <li><Link to="/ride" className={styles.footerLink}>Intercity Travel</Link></li>
              <li><Link to="/ride" className={styles.footerLink}>Corporate Rides</Link></li>
              <li><Link to="/ride" className={styles.footerLink}>KRH Go</Link></li>
            </ul>
          </div>

          <div className={styles.linksGroup}>
            <h4 className={styles.groupTitle}>Company</h4>
            <ul className={styles.linkList}>
              <li><Link to="/about" className={styles.footerLink}>About Us</Link></li>
              <li><Link to="/drive" className={styles.footerLink}>Drive With Us</Link></li>
              <li><Link to="/safety" className={styles.footerLink}>Safety</Link></li>
              <li><Link to="/about" className={styles.footerLink}>Careers</Link></li>
              <li><Link to="/about" className={styles.footerLink}>Press</Link></li>
            </ul>
          </div>

          <div className={styles.linksGroup}>
            <h4 className={styles.groupTitle}>Support</h4>
            <ul className={styles.linkList}>
              <li><Link to="/" className={styles.footerLink}>Help Center</Link></li>
              <li><Link to="/" className={styles.footerLink}>Contact Us</Link></li>
              <li><Link to="/" className={styles.footerLink}>Privacy Policy</Link></li>
              <li><Link to="/" className={styles.footerLink}>Terms of Service</Link></li>
            </ul>
          </div>

          <div className={styles.linksGroup}>
            <h4 className={styles.groupTitle}>Contact</h4>
            <ul className={styles.contactList}>
              <li className={styles.contactItem}>
                <MapPin size={16} className={styles.contactIcon} />
                <span>Islamabad, Pakistan</span>
              </li>
              <li className={styles.contactItem}>
                <Phone size={16} className={styles.contactIcon} />
                <span>+92 300 123 4567</span>
              </li>
              <li className={styles.contactItem}>
                <Mail size={16} className={styles.contactIcon} />
                <span>support@khaqanrides.pk</span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} Khaqan's Ride Hailing. All rights reserved.
          </p>
          <div className={styles.bottomLinks}>
            <a href="#" className={styles.footerLink}>Privacy</a>
            <a href="#" className={styles.footerLink}>Terms</a>
            <a href="#" className={styles.footerLink}>Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
