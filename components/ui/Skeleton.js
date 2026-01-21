import styles from './Skeleton.module.css';

export default function Skeleton({
    variant = 'rectangular',
    width = '100%',
    height = '20px',
    className = ''
}) {
    const variantClass = styles[variant] || styles.rectangular;

    return (
        <div
            className={`${styles.skeleton} ${variantClass} ${className}`}
            style={{ width, height }}
        />
    );
}
