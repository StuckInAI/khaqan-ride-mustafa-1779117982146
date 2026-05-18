import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Car } from 'lucide-react';
import styles from './Header.module.css';
import clsx from 'clsx';

const navItems = [
  { label: 'Ride', href: '/ride' },
  { label: 'Drive', href: '/drive' },
  { label: 'Safety', href: '/safety' },
  { label: 'About', href: '/about' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', () => {
      setScrolled(window.scrollY > 20);
    }, { passive: true });
  }

  return (
    <header className={clsx(styles.header, scrolled && styles.scrolled)}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <div className={styles.logoIcon}>
            <Car size={22} color="white" />
          </div>
          <span className={styles.logoText}>Khaqan's Rides</span>
        </Link>

        <nav className={styles.nav}>
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                clsx(styles.navLink, isActive && styles.navLinkActive)
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link to="/drive" className={styles.btnOutline}>
            Become a Driver
          </Link>
          <Link to="/ride" className={styles.btnPrimary}>
            Book a Ride
          </Link>
        </div>

        <button
          className={styles.menuToggle}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className={styles.mobileMenu}>
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                clsx(styles.mobileNavLink, isActive && styles.mobileNavLinkActive)
              }
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <div className={styles.mobileActions}>
            <Link
              to="/drive"
              className={styles.btnOutline}
              onClick={() => setMobileOpen(false)}
            >
              Become a Driver
            </Link>
            <Link
              to="/ride"
              className={styles.btnPrimary}
              onClick={() => setMobileOpen(false)}
            >
              Book a Ride
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
