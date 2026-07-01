import { motion } from 'framer-motion';
import '../styles/animations.css';

// Skeleton Card Loader
export function SkeletonCard() {
  return (
    <motion.div
      className="skeleton-card-wrapper"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        background: 'white',
        borderRadius: '20px',
        overflow: 'hidden',
        padding: 0,
      }}
    >
      <div className="skeleton skeleton-card" style={{ marginBottom: 0, borderRadius: '20px 20px 0 0' }} />
      <div style={{ padding: '20px' }}>
        <div className="skeleton skeleton-text" style={{ width: '60%', marginBottom: '12px' }} />
        <div className="skeleton skeleton-text" style={{ width: '40%', marginBottom: '16px' }} />
        <div className="skeleton skeleton-text" style={{ width: '100%', marginBottom: '8px' }} />
        <div className="skeleton skeleton-text" style={{ width: '80%' }} />
      </div>
    </motion.div>
  );
}

// Skeleton Text Lines
export function SkeletonText({ lines = 3, width = '100%' }) {
  return (
    <>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="skeleton skeleton-text"
          style={{
            width: i === lines - 1 ? '60%' : width,
          }}
        />
      ))}
    </>
  );
}

// Skeleton Avatar
export function SkeletonAvatar({ size = 40 }) {
  return (
    <div
      className="skeleton skeleton-avatar"
      style={{
        width: size,
        height: size,
      }}
    />
  );
}

// Skeleton Grid for Course Cards
export function SkeletonGrid({ count = 6 }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: '28px',
      }}
    >
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

// Loading Spinner
export function LoadingSpinner({ size = 'medium' }) {
  const sizeClasses = {
    small: 'spinner-small',
    medium: '',
    large: 'spinner-large',
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '40px',
      }}
    >
      <div className={`spinner ${sizeClasses[size]}`} />
    </div>
  );
}

export default SkeletonCard;
