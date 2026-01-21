"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactCTA from "@/components/ContactCTA";
import styles from "./Blog.module.css";
import Link from "next/link";
import { Calendar, User, ArrowRight } from "lucide-react";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import { motion } from "framer-motion";
import Skeleton from "@/components/ui/Skeleton";

const posts = [
    {
        id: 1,
        title: "The Future of AI in Search Engine Optimization",
        desc: "How generative AI is changing the landscape of SEO and what you need to do to stay ahead.",
        date: "Dec 30, 2025",
        author: "Strategy Team",
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 2,
        title: "Mastering ROAS for Enterprise Google Ads",
        desc: "A deep dive into advanced bidding strategies and funnel-based advertising for large scale brands.",
        date: "Dec 28, 2025",
        author: "PPC Dept",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 3,
        title: "Local SEO in 2026: Complete Guide",
        desc: "Master Google Business Profile optimization and dominate local search results in your area.",
        date: "Dec 25, 2025",
        author: "SEO Team",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 4,
        title: "Social Media Advertising: Facebook vs Instagram",
        desc: "Compare platform performance, targeting options, and ROI to choose the right channel for your brand.",
        date: "Dec 22, 2025",
        author: "Social Media Team",
        image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 5,
        title: "Amazon SEO: Ranking Your Products on Page 1",
        desc: "Learn the algorithm secrets and keyword strategies to boost your Amazon product visibility.",
        date: "Dec 20, 2025",
        author: "eCommerce Team",
        image: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 6,
        title: "Content Marketing That Converts",
        desc: "Data-driven content strategies that turn readers into customers and boost organic traffic.",
        date: "Dec 18, 2025",
        author: "Content Team",
        image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 7,
        title: "Technical SEO Checklist for 2026",
        desc: "Core Web Vitals, mobile-first indexing, and schema markup - everything you need to know.",
        date: "Dec 15, 2025",
        author: "Technical Team",
        image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 8,
        title: "Video Marketing: YouTube Ads Best Practices",
        desc: "Create high-performing video campaigns that engage audiences and drive conversions.",
        date: "Dec 12, 2025",
        author: "Media Team",
        image: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?q=80&w=800&auto=format&fit=crop"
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

export default function BlogPage() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate loading delay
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
                        Insights
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className={styles.title}
                    >
                        Marketing <span className="text-gradient">Intelligence</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className={styles.description}
                    >
                        Expert analysis, industry trends, and data-driven guides to help you master the digital landscape.
                    </motion.p>
                </div>
            </section>

            <section className={styles.gridSection}>
                <div className="container">
                    {loading ? (
                        <div className={styles.grid}>
                            {[...Array(8)].map((_, index) => (
                                <div key={index} className={styles.postCard}>
                                    <div className={styles.imageWrapper}>
                                        <Skeleton variant="card" height="200px" />
                                    </div>
                                    <div className={styles.info}>
                                        <div className={styles.meta}>
                                            <Skeleton width="80px" height="16px" />
                                            <Skeleton width="100px" height="16px" />
                                        </div>
                                        <Skeleton width="90%" height="24px" style={{ marginTop: '1rem' }} />
                                        <Skeleton width="100%" height="20px" style={{ marginTop: '0.5rem' }} />
                                        <Skeleton width="100px" height="20px" style={{ marginTop: '1rem' }} />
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
                            {posts.map((post) => (
                                <motion.article key={post.id} className={styles.postCard} variants={itemVariants}>
                                    <div className={styles.imageWrapper}>
                                        <img src={post.image} alt={post.title} className={styles.image} />
                                    </div>
                                    <div className={styles.info}>
                                        <div className={styles.meta}>
                                            <span><Calendar size={14} /> {post.date}</span>
                                            <span><User size={14} /> {post.author}</span>
                                        </div>
                                        <h3>{post.title}</h3>
                                        <p>{post.desc}</p>
                                        <Link href={`/blog/${post.id}`} className={styles.readMore}>
                                            Read Article <ArrowRight size={18} />
                                        </Link>
                                    </div>
                                </motion.article>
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
