"use client";

import Link from "next/link";
import styles from "./Header.module.css";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { SERVICE_CATEGORIES } from "@/constants/services";

const Header = ({ dark = false }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeMega, setActiveMega] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Services", href: "/services", hasMega: true },
        { name: "Portfolio", href: "/portfolio" },
        { name: "Case Studies", href: "/case-studies" },
        { name: "Blog", href: "/blog" },
        { name: "About", href: "/about" },
    ];

    return (
        <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""} ${dark ? styles.dark : ""}`}>
            <div className={`container ${styles.headerContainer} `}>
                <Link href="/" className={styles.logo}>
                    Marketing<span>Niti</span>
                </Link>

                {/* Desktop Nav */}
                <nav className={styles.desktopNav}>
                    {navLinks.map((link) => (
                        <div
                            key={link.name}
                            className={styles.navItem}
                            onMouseEnter={() => link.hasMega && setActiveMega(true)}
                            onMouseLeave={() => link.hasMega && setActiveMega(false)}
                        >
                            <Link href={link.href} className={styles.navLink}>
                                {link.name} {link.hasMega && <ChevronDown size={14} />}
                            </Link>

                            {link.hasMega && activeMega && (
                                <div className={styles.megaMenu}>
                                    <div className={styles.megaGrid}>
                                        {SERVICE_CATEGORIES.map((cat) => (
                                            <Link
                                                key={cat.id}
                                                href={`/services/${cat.id}`}
                                                className={styles.megaCategory}
                                                onClick={() => setActiveMega(false)}
                                            >
                                                <div className={styles.catHeader}>
                                                    <cat.icon size={20} className={styles.catIcon} />
                                                    <h4>{cat.title}</h4>
                                                </div>
                                                <p className={styles.catDesc}>
                                                    {cat.id === "web-dev"
                                                        ? "Modern websites and e-commerce solutions built to scale."
                                                        : "Data-driven advertising campaigns to grow your ROI."}
                                                </p>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                    <Link href="/contact" className={styles.ctaButton}>
                        Get Proposal <ArrowRight size={18} />
                    </Link>
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    className={styles.mobileMenuToggle}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Nav */}
            {isMenuOpen && (
                <nav className={styles.mobileNav}>
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={styles.mobileNavLink}
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        href="/contact"
                        className={styles.mobileCtaButton}
                        onClick={() => setIsMenuOpen(false)}
                    >
                        Get a Proposal
                    </Link>
                </nav>
            )}
        </header>
    );
};

export default Header;
