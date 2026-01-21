import Link from "next/link";
import styles from "./Footer.module.css";
import { Facebook, Twitter, Instagram, Linkedin, Send } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/constants/services";

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.footerGrid}>
                    <div className={styles.brandCol}>
                        <Link href="/" className={styles.logo}>
                            Marketing<span>Niti</span>
                        </Link>
                        <p className={styles.brandDesc}>
                            Specialized digital agency helping brands scale with premium web development and high-ROI advertising campaigns.
                        </p>
                        <div className={styles.socials}>
                            <Link href="#"><Facebook size={20} /></Link>
                            <Link href="#"><Twitter size={20} /></Link>
                            <Link href="https://instagram.com/marketingniti2025"><Instagram size={20} /></Link>
                            <Link href="#"><Linkedin size={20} /></Link>
                        </div>
                    </div>

                    <div className={styles.servicesCol}>
                        <h4>Our Services</h4>
                        <div className={styles.servicesGrid}>
                            {SERVICE_CATEGORIES.map((cat) => (
                                <div key={cat.id} className={styles.footerCat}>
                                    <h5>
                                        <Link href={`/services/${cat.id}`}>{cat.title}</Link>
                                    </h5>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className={styles.newsletterCol}>
                        <h4>Subscribe to Insights</h4>
                        <p>Get the latest digital marketing strategies delivered to your inbox.</p>
                        <form className={styles.newsletterForm}>
                            <input type="email" placeholder="Email Address" required />
                            <button type="submit"><Send size={20} /></button>
                        </form>
                    </div>
                </div>

                <div className={styles.footerBottom}>
                    <p>&copy; {new Date().getFullYear()} MarketingNiti Agency. All rights reserved.</p>
                    <div className={styles.bottomLinks}>
                        <Link href="#">Privacy Policy</Link>
                        <Link href="#">Terms of Service</Link>
                        <Link href="#">Sitemap</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
