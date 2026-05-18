import clsx from 'clsx';
import styles from './Badge.module.css';

type BadgeProps = {
  children: React.ReactNode;
  variant?: 'green' | 'yellow' | 'blue' | 'gray';
};

export default function Badge({ children, variant = 'green' }: BadgeProps) {
  return (
    <span className={clsx(styles.badge, styles[variant])}>
      {children}
    </span>
  );
}
