import { Car, Bike, Package, Building2, CalendarClock, MapPin } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import styles from './Services.module.css';

const services = [
  {
    icon: Car,
    name: 'KRH Comfort',
    description: 'Premium sedans for a comfortable ride experience.',
    tag: 'Popular',
    tagVariant: 'green' as const,
  },
  {
    icon: Car,
    name: 'KRH Go',
    description: 'Affordable everyday rides to get you where you need to go.',
    tag: 'Best Value',
    tagVariant: 'yellow' as const,
  },
  {
    icon: Bike,
    name: 'KRH Bike',
    description: 'Quick motorcycle rides to beat city traffic.',
    tag: 'Fast',
    tagVariant: 'blue' as const,
  },
  {
    icon: Building2,
    name: 'Corporate',
    description: 'Business travel solutions for companies and teams.',
    tag: null,
    tagVariant: 'gray' as const,
  },
  {
    icon: Package,
    name: 'Delivery',
    description: 'Send packages and documents across the city.',
    tag: null,
    tagVariant: 'gray' as const,
  },
  {
    icon: CalendarClock,
    name: 'Scheduled',
    description: 'Book rides in advance for flights, events, and more.',
    tag: 'New',
    tagVariant: 'green' as const,
  },
  {
    icon: MapPin,
    name: 'Intercity',
    description: 'Travel comfortably between cities at great rates.',
    tag: null,
    tagVariant: 'gray' as const,
  },
];

export default function Services() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Our Services</span>
          <h2 className={styles.title}>Rides for every need</h2>
          <p className={styles.subtitle}>
            From quick city rides to intercity travel, we have a service that fits your lifestyle and budget.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div key={idx} className={styles.card}>
                <div className={styles.cardTop}>
                  <div className={styles.iconWrapper}>
                    <Icon size={24} />
                  </div>
                  {service.tag && (
                    <Badge variant={service.tagVariant}>{service.tag}</Badge>
                  )}
                </div>
                <h3 className={styles.cardTitle}>{service.name}</h3>
                <p className={styles.cardDesc}>{service.description}</p>
                <div className={styles.cardArrow}>Learn more →</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
