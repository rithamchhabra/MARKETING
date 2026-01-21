"use client";

import styles from "./Hero.module.css";
import Button from "./ui/Button";
import { ArrowRight, Play } from "lucide-react";
import { motion } from "framer-motion";

const Hero = () => {
    return (
        <section className={styles.hero}>
            <div className={`container ${styles.heroContainer}`}>
                <div className={styles.content}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className={styles.badge}
                    >
                        <span className={styles.badgePulse}></span>
                        Leading Digital Agency
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className={styles.title}
                    >
                        We Build Digital <span className="text-gradient">Growth</span> That Scales Your Business
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className={styles.description}
                    >
                        Transform your brand with expert-led web development and high-converting ad campaigns.
                        We build high-performance digital experiences that turn clicks into customers.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className={styles.actions}
                    >
                        <Button href="/contact" size="lg">
                            Get Started <ArrowRight size={20} />
                        </Button>
                        <Button variant="outline" size="lg" className={styles.videoButton}>
                            <div className={styles.playIcon}><Play size={16} fill="currentColor" /></div>
                            Our Story
                        </Button>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className={styles.trust}
                    >
                        <div className={styles.trustIcons}>
                            {/* Simplified placeholders for client logos */}
                            <div className={styles.trustItem}>Google Partner</div>
                            <div className={styles.trustItem}>Meta Business</div>
                            <div className={styles.trustItem}>HubSpot</div>
                        </div>
                    </motion.div>
                </div>
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className={styles.visual}
                >
                    <div className={styles.floatingCard}>
                        <div className={styles.statsIcon}>📈</div>
                        <div>
                            <div className={styles.statsValue}>+145%</div>
                            <div className={styles.statsLabel}>Avg. Growth</div>
                        </div>
                    </div>
                    <div className={styles.mainImage}>
                        {/* Simple geometric representation as substitute for complex illustration */}
                        <div className={styles.imageShape}></div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
