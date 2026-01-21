import styles from "./Stats.module.css";

const stats = [
    { label: "Projects Completed", value: "250+" },
    { label: "Happy Clients", value: "180+" },
    { label: "Growth Percentage", value: "145%" },
    { label: "Awards Won", value: "15+" },
];

const Stats = () => {
    return (
        <section className={styles.statsSection}>
            <div className={`container ${styles.grid}`}>
                {stats.map((stat, index) => (
                    <div key={index} className={styles.card}>
                        <div className={styles.value}>{stat.value}</div>
                        <div className={styles.label}>{stat.label}</div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Stats;
