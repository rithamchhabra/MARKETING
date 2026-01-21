"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactCTA from "@/components/ContactCTA";
import styles from "./CaseStudies.module.css";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import { motion } from "framer-motion";
import Skeleton from "@/components/ui/Skeleton";

const cases = [
    {
        id: 1,
        title: "EcoDrive Enterprise",
        category: "SEO & Digital Strategy",
        result: "+240% Organic Traffic",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 2,
        title: "LuxFranchise Global",
        category: "PPC & Lead Generation",
        result: "4.5x ROAS Increase",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 3,
        title: "TechFlow Systems",
        category: "Web Design & CRO",
        result: "12% Conversion Boost",
        image: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 4,
        title: "StyleHub eCommerce",
        category: "Shopify SEO & PPC",
        result: "+180% Revenue Growth",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 5,
        title: "FreshMart Organics",
        category: "Amazon Marketing",
        result: "Top 3 Rankings in 90 Days",
        image: "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 6,
        title: "UrbanFit Franchise",
        category: "Social Media & Branding",
        result: "+350% Instagram Engagement",
        image: "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 7,
        title: "FinTech Solutions Ltd",
        category: "B2B Lead Generation",
        result: "50+ Qualified Leads/Month",
        image: "https://images.unsplash.com/photo-1560472355-536de3962603?q=80&w=800&auto=format&fit=crop"
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5
        }
    }
};

export default function CaseStudiesPage() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <main className={styles.page}>
            <Header />
            <section className={styles.hero}>
                <div className="container">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className={styles.badge}
                    >
                        Our Work
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className={styles.title}
                    >
                        Results That <span className="text-gradient">Speak</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className={styles.description}
                    >
                        We don't just deliver services; we deliver measurable growth. Explore how we've helped enterprise brands and franchises dominate their markets.
                    </motion.p>
                </div>
            </section>

            <section className={styles.gridSection}>
                <div className="container">
                    {loading ? (
                        <div className={styles.grid}>
                            {[...Array(7)].map((_, index) => (
                                <div key={index} className={styles.caseCard}>
                                    <div className={styles.imageWrapper}>
                                        <Skeleton variant="card" height="250px" />
                                    </div>
                                    <div className={styles.info}>
                                        <Skeleton width="120px" height="18px" />
                                        <Skeleton width="80%" height="24px" style={{ marginTop: '0.75rem' }} />
                                        <Skeleton width="150px" height="32px" style={{ marginTop: '1rem' }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <motion.div
                            className={styles.grid}
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-50px" }}
                        >
                            {cases.map((item) => (
                                <motion.div key={item.id} className={styles.caseCard} variants={itemVariants}>
                                    <div className={styles.imageWrapper}>
                                        <img src={item.image} alt={item.title} className={styles.image} />
                                        <div className={styles.overlay}>
                                            <Link href={`/case-studies/${item.id}`} className={styles.viewLink}>
                                                View Case Study <ArrowUpRight size={20} />
                                            </Link>
                                        </div>
                                    </div>
                                    <div className={styles.info}>
                                        <span className={styles.category}>{item.category}</span>
                                        <h3>{item.title}</h3>
                                        <div className={styles.resultBadge}>{item.result}</div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </div>
            </section>

            <ScrollAnimation>
                <ContactCTA />
            </ScrollAnimation>
            <Footer />
        </main>
    );
}
