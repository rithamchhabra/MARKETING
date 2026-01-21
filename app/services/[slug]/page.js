import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactCTA from "@/components/ContactCTA";
import Button from "@/components/ui/Button";
import styles from "./ServiceDetail.module.css";
import { CheckCircle2, ArrowRight, Zap, Trophy, Settings, Users } from "lucide-react";
import { SERVICE_DETAILS, SERVICE_CATEGORIES } from "@/constants/services";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import { motion } from "framer-motion";

export function generateStaticParams() {
    const slugSet = new Set();

    // Collect all unique IDs from categories
    SERVICE_CATEGORIES.forEach(cat => {
        cat.services.forEach(s => {
            if (s.id) slugSet.add(String(s.id));
        });
    });

    // Collect all keys from details
    Object.keys(SERVICE_DETAILS).forEach(key => {
        if (key) slugSet.add(String(key));
    });

    return Array.from(slugSet).map((slug) => ({
        slug: slug,
    }));
}

export default async function ServiceDetail({ params }) {
    const { slug } = await params;
    const service = SERVICE_DETAILS[slug] || SERVICE_DETAILS["web-dev"];

    if (!service) {
        return <div>Service not found</div>; // Fallback
    }

    return (
        <main className={styles.page}>
            <Header />

            {/* Hero Section */}
            <section className={styles.hero}>
                <div className="container">
                    <div className={styles.heroGrid}>
                        <div className={styles.heroContent}>
                            <ScrollAnimation direction="right">
                                <span className={styles.badge}>Services / {service.category ? service.category.replace("-", " ") : "Service"}</span>
                                <h1 className={styles.title}>{service.title}</h1>
                                <p className={styles.description}>{service.description}</p>
                                <Button href="/contact" size="lg">Get Free Strategy Call <ArrowRight size={20} /></Button>
                            </ScrollAnimation>
                        </div>
                        <ScrollAnimation className={styles.heroVisual} direction="left" delay={0.2}>
                            <div className={styles.visualCard}>
                                <div className={styles.visualHeader}>
                                    <div className={styles.visualDot} />
                                    <div className={styles.visualDot} />
                                    <div className={styles.visualDot} />
                                </div>
                                <div className={styles.visualBody}>
                                    <div className={styles.mockGraph}>
                                        <div className={styles.bar} style={{ height: "40%" }} />
                                        <div className={styles.bar} style={{ height: "70%" }} />
                                        <div className={styles.bar} style={{ height: "55%" }} />
                                        <div className={styles.bar} style={{ height: "90%" }} />
                                    </div>
                                    <div className={styles.mockStats}>
                                        <div className={styles.stat}>
                                            <span className={styles.statVal}>+145%</span>
                                            <span className={styles.statLab}>Visibility</span>
                                        </div>
                                        <div className={styles.stat}>
                                            <span className={styles.statVal}>2.4k</span>
                                            <span className={styles.statLab}>Leads</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </ScrollAnimation>
                    </div>
                </div>
            </section>

            {/* Structured Sections */}
            <section className={styles.detailsSection}>
                <div className="container">
                    <div className={styles.detailsGrid}>
                        {/* Left Column: What & Who */}
                        <div className={styles.mainInfo}>
                            <ScrollAnimation delay={0.1}>
                                <div className={styles.infoBlock}>
                                    <div className={styles.iconHeading}>
                                        <Zap className={styles.infoIcon} />
                                        <h2>What is this service?</h2>
                                    </div>
                                    <p>{service.whatIsIt}</p>
                                </div>
                            </ScrollAnimation>

                            <ScrollAnimation delay={0.2}>
                                <div className={styles.infoBlock}>
                                    <div className={styles.iconHeading}>
                                        <Users className={styles.infoIcon} />
                                        <h2>Who is it for?</h2>
                                    </div>
                                    <p>{service.whoIsItFor}</p>
                                </div>
                            </ScrollAnimation>

                            <ScrollAnimation delay={0.3}>
                                <div className={styles.infoBlock}>
                                    <div className={styles.iconHeading}>
                                        <Settings className={styles.infoIcon} />
                                        <h2>Our Approach</h2>
                                    </div>
                                    <div className={styles.approachList}>
                                        {service.approach.map((item, index) => (
                                            <div key={index} className={styles.approachItem}>
                                                <span className={styles.stepNum}>{index + 1}</span>
                                                <p>{item}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </ScrollAnimation>
                        </div>

                        {/* Right Column: Tools & Results */}
                        <div className={styles.sideInfo}>
                            <ScrollAnimation direction="left" delay={0.2}>
                                <div className={styles.premiumBox}>
                                    <h3>Tools we use</h3>
                                    <div className={styles.toolsGrid}>
                                        {service.tools.map((tool) => (
                                            <span key={tool} className={styles.toolTag}>{tool}</span>
                                        ))}
                                    </div>
                                </div>
                            </ScrollAnimation>

                            <ScrollAnimation direction="left" delay={0.3}>
                                <div className={`${styles.premiumBox} ${styles.resultsBox}`}>
                                    <div className={styles.iconHeading}>
                                        <Trophy className={styles.infoIcon} />
                                        <h3>Expected Results</h3>
                                    </div>
                                    <p className={styles.resultsValue}>{service.results}</p>
                                </div>
                            </ScrollAnimation>
                        </div>
                    </div>
                </div>
            </section>

            <ScrollAnimation>
                <ContactCTA />
            </ScrollAnimation>
            <Footer />
        </main>
    );
}
