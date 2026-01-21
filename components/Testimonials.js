import styles from "./Testimonials.module.css";
import { Star, Quote } from "lucide-react";

const testimonials = [
    {
        name: "Rahul Sharma",
        role: "Founder, Trendify eCommerce",
        quote: "Our sales tripled after MarketingNiti rebuilt our store. The website is incredibly fast and the user experience is flawless. Best investment for our business!",
        rating: 5,
    },
    {
        name: "Sarah Miller",
        role: "Marketing Head, Elite Estates",
        quote: "Their Meta and Google Ads strategy is brilliant. We started getting high-quality leads from day one with a 4x return on our ad spend. Highly recommend!",
        rating: 5,
    },
    {
        name: "Rajesh Gupta",
        role: "CEO, TechNova Solutions",
        quote: "A rare team that understands both tech and marketing. Their custom web solution and strategic ad campaigns helped us scale from 0 to 10k users in months.",
        rating: 5,
    },
];

const Testimonials = () => {
    return (
        <section className="section-padding bg-muted">
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.title}>What Our <span className="text-gradient">Clients Say</span></h2>
                    <p className={styles.subtitle}>Don&apos;t just take our word for it. Hear from the businesses we&apos;ve helped grow.</p>
                </div>
                <div className={styles.grid}>
                    {testimonials.map((t, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.quoteIcon}><Quote size={32} /></div>
                            <p className={styles.quote}>&quot;{t.quote}&quot;</p>
                            <div className={styles.rating}>
                                {[...Array(t.rating)].map((_, i) => (
                                    <Star key={i} size={16} fill="hsl(var(--accent))" color="hsl(var(--accent))" />
                                ))}
                            </div>
                            <div className={styles.author}>
                                <div className={styles.avatar}>{t.name.charAt(0)}</div>
                                <div>
                                    <div className={styles.name}>{t.name}</div>
                                    <div className={styles.role}>{t.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
