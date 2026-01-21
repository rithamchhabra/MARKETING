"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactCTA from "@/components/ContactCTA";
import styles from "./ServicesPage.module.css";
import { SERVICE_CATEGORIES } from "@/constants/services";
import Link from "next/link";
import { motion } from "framer-motion";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import Skeleton from "@/components/ui/Skeleton";

export default function ServicesPage() {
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
                        Our Services
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className={styles.title}
                    >
                        Comprehensive <span className="text-gradient">Digital Solutions</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className={styles.description}
                    >
                        We specialize in high-performance web development and strategic advertising campaigns (Meta & Google Ads) to help your business grow.
                    </motion.p>
                </div>
            </section>

            <section className={styles.megaSection}>
                <div className="container">
                    {loading ? (
                        <div className={styles.megaGrid}>
                            {[...Array(12)].map((_, index) => (
                                <div key={index} className={styles.categoryCard}>
                                    <Skeleton variant="circular" width="48px" height="48px" />
                                    <Skeleton width="150px" height="24px" style={{ marginTop: '1rem' }} />
                                    <div style={{ marginTop: '1rem' }}>
                                        <Skeleton width="100%" height="16px" />
                                        <Skeleton width="100%" height="16px" style={{ marginTop: '0.5rem' }} />
                                        <Skeleton width="80%" height="16px" style={{ marginTop: '0.5rem' }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <ScrollAnimation className={styles.megaGrid}>
                            {SERVICE_CATEGORIES.map((category) => (
                                <div key={category.id} className={styles.categoryCard}>
                                    <div className={styles.categoryHeader}>
                                        <category.icon size={48} className={styles.categoryIcon} />
                                        <h3>{category.title}</h3>
                                    </div>
                                    <p className={styles.categoryDesc}>
                                        {category.id === "web-dev"
                                            ? "Expertly crafted websites and high-performance e-commerce stores designed to accelerate your digital growth."
                                            : "Strategic paid advertising campaigns designed to maximize reach and drive measurable business results."}
                                    </p>
                                    <Link href={`/services/${category.id}`} className={styles.learnMore}>
                                        Explore Service
                                    </Link>
                                </div>
                            ))}
                        </ScrollAnimation>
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
