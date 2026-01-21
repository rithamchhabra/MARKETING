"use client";

import styles from "./Services.module.css";
import ServiceCard from "./ServiceCard";
import { Globe, Megaphone } from "lucide-react";
import { motion } from "framer-motion";

const services = [
    {
        icon: Globe,
        title: "Web Development",
        description: "High-performance, modern websites and e-commerce stores built to convert visitors into customers.",
        href: "/services/web-dev"
    },
    {
        icon: Megaphone,
        title: "Ad Running (Meta & Google)",
        description: "Strategic advertising campaigns on Meta and Google to drive high-quality leads and sales for your business.",
        href: "/services/ads-management"
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5
        }
    }
};

const Services = () => {
    return (
        <section className="section-padding" id="services">
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.title}>Our Core <span className="text-gradient">Services</span></h2>
                    <p className={styles.subtitle}>
                        We provide comprehensive digital solutions tailored to help your business thrive in the modern landscape.
                    </p>
                </div>
                <motion.div
                    className={styles.grid}
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                >
                    {services.map((service, index) => (
                        <motion.div key={index} variants={itemVariants}>
                            <ServiceCard {...service} />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Services;
