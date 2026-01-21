import styles from "./ContactCTA.module.css";
import Button from "./ui/Button";
import { ArrowRight } from "lucide-react";

const ContactCTA = () => {
    return (
        <section className={styles.ctaSection}>
            <div className={`container ${styles.container}`}>
                <div className={styles.content}>
                    <h2 className={styles.title}>Ready to <span className="text-gradient">Scale Your Business?</span></h2>
                    <p className={styles.description}>
                        Join 180+ companies that have grown their digital presence with us.
                        Get a free audit and consultation today.
                    </p>
                    <div className={styles.actions}>
                        <Button href="/contact" size="lg">
                            Get Your Free Audit <ArrowRight size={20} />
                        </Button>
                        <Button href="/about" variant="outline" size="lg">
                            Learn More
                        </Button>
                    </div>
                </div>
            </div>
            <div className={styles.decoration}></div>
        </section>
    );
};

export default ContactCTA;
