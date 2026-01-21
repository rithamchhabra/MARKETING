import styles from "./ServiceCard.module.css";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const ServiceCard = ({ icon: Icon, title, description, href }) => {
    return (
        <div className={styles.card}>
            <div className={styles.iconWrapper}>
                <Icon size={32} />
            </div>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.description}>{description}</p>
            <Link href={href} className={styles.link}>
                Learn More <ArrowRight size={18} />
            </Link>
        </div>
    );
};

export default ServiceCard;
