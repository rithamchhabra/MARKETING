"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactCTA from "@/components/ContactCTA";
import Stats from "@/components/Stats";
import styles from "./AboutPage.module.css";
import Image from "next/image";
import { motion } from "framer-motion";
import ScrollAnimation from "@/components/ui/ScrollAnimation";

export default function AboutPage() {
    return (
        <main>
            <Header />
            <section className={styles.hero}>
                <div className="container">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className={styles.title}
                    >
                        We Are <span className="text-gradient">DigitalPulse</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className={styles.description}
                    >
                        A collective of creators, strategists, and technologists dedicated to scaling brands in the digital age.
                    </motion.p>
                </div>
            </section>

            <section className="section-padding">
                <div className={`container ${styles.storyGrid}`}>
                    <ScrollAnimation className={styles.storyContent} direction="right">
                        <h2>Our Story</h2>
                        <p>
                            Founded in 2015, DigitalPulse began with a simple mission: to bridge the gap between traditional business goals and modern digital possibilities.
                        </p>
                        <p>
                            Over the years, we've evolved from a small boutique agency into a full-service digital powerhouse, serving clients across five continents.
                        </p>
                        <div className={styles.values}>
                            <div className={styles.valueItem}>
                                <h3>Innovation First</h3>
                                <p>We leverage the latest tech to give you a competitive edge.</p>
                            </div>
                            <div className={styles.valueItem}>
                                <h3>Results Oriented</h3>
                                <p>We focus on KPIs that actually matter to your bottom line.</p>
                            </div>
                        </div>
                    </ScrollAnimation>
                    <ScrollAnimation className={styles.storyVisual} direction="left" delay={0.2}>
                        <div className={styles.imagePlaceholder}>Vision & Mission</div>
                    </ScrollAnimation>
                </div>
            </section>

            <ScrollAnimation>
                <Stats />
            </ScrollAnimation>
            <ScrollAnimation>
                <ContactCTA />
            </ScrollAnimation>
            <Footer />
        </main>
    );
}
