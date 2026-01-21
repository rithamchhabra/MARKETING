"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import styles from "./ContactPage.module.css";
import { Mail, Phone, Shield, Award, Trophy, MessageCircle } from "lucide-react";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import { motion } from "framer-motion";

export default function ContactPage() {
    return (
        <main className={styles.page}>
            <Header />

            <section className={styles.contactSection}>
                <div className="container">
                    <div className={styles.grid}>
                        {/* Info Column */}
                        <ScrollAnimation className={styles.infoCol} direction="up">
                            <span className={styles.badge}>Contact Us</span>
                            <h2 className={styles.sectionTitle}>Ready to Scale Your <span className="text-gradient">Brand?</span></h2>
                            <p className={styles.sectionDesc}>
                                Book a free strategy session with our experts. We&apos;ll analyze your current digital presence and provide a clear roadmap for growth.
                            </p>

                            <div className={styles.contactCards}>
                                <div className={styles.infoCard}>
                                    <div className={styles.iconBox}><Phone size={24} /></div>
                                    <div>
                                        <h4>Call Experts</h4>
                                        <p>+91 7089988960</p>
                                    </div>
                                </div>
                                <div className={styles.infoCard}>
                                    <div className={styles.iconBox}><Mail size={24} /></div>
                                    <div>
                                        <h4>Email Us</h4>
                                        <p>Marketingniti@gmail.com</p>
                                    </div>
                                </div>
                            </div>

                            <div className={styles.trustSection}>
                                <p>Trusted by Global Brands</p>
                                <div className={styles.trustLogos}>
                                    <Shield size={32} className={styles.trustIcon} />
                                    <Award size={32} className={styles.trustIcon} />
                                    <Trophy size={32} className={styles.trustIcon} />
                                </div>
                            </div>
                        </ScrollAnimation>

                        {/* Form Column */}
                        <ScrollAnimation className={styles.formCol} delay={0.2} direction="up">
                            <div className={styles.formWrapper}>
                                <h3>Request a Free Proposal</h3>
                                <ContactForm />
                            </div>
                        </ScrollAnimation>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}


