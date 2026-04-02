import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactCTA from "@/components/ContactCTA";
import Button from "@/components/ui/Button";
import styles from "./ServiceDetail.module.css";
import { CheckCircle2, ArrowRight, Zap, Trophy, Settings, Users, MonitorSmartphone, ExternalLink } from "lucide-react";
import { SERVICE_DETAILS, SERVICE_CATEGORIES } from "@/constants/services";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import { motion } from "framer-motion";
import Beams from "@/components/ui/Beams";

const PORTFOLIO_CATEGORIES = [
    {
        category: "Featured Projects",
        projects: [
            { title: "Baithak Cafe", url: "https://baithakcafe.marketingniti.com", desc: "A modern cafe website tailored for a great digital experience." },
            { title: "Aatha Cloud Kitchen", url: "https://aathacloudkitchen.marketingniti.com", desc: "Sleek and responsive cloud kitchen platform for quick orders." },
            { title: "One Spoon", url: "https://onespoon.marketingniti.com", desc: "Vibrant restaurant portal built with performance in mind." },
        ]
    },
    {
        category: "Hospitality & Luxury Resorts",
        projects: [
            { title: "Niramaya", url: "https://www.niramaya.com.au/", desc: "Luxury boutique accommodation and wellness retreat in Australia." },
            { title: "RAAS Hotels", url: "https://www.raashotels.com/", desc: "Sophisticated boutique hotels blending heritage with modern luxury." },
            { title: "Postcard Resorts", url: "https://www.postcardresorts.com/", desc: "High-end experiential luxury resorts across iconic destinations." }
        ]
    },
    {
        category: "Finance & Real Estate",
        projects: [
            { title: "Asset Class", url: "https://www.assetclass.com/", desc: "Comprehensive investment management and wealth platform." },
            { title: "OneNivesh", url: "https://onenivesh.com", image: "/onenivesh.png", desc: "Professional financial consulting and investment platform." },
            { title: "Purvest", url: "https://purvest.com", desc: "A clean and modern corporate website for business services." },
            { title: "Laurel Finserv", url: "https://laurelfinserv.com", desc: "Comprehensive financial services website with a premium feel." },
        ]
    },
    {
        category: "Corporate & Industrial",
        projects: [
            { title: "PCL Construction", url: "https://www.pcl.com/ca/en", desc: "A global leader in construction and infrastructure development." },
            { title: "Triveni Group", url: "https://www.trivenigroup.com/", desc: "Large-scale engineering and multi-industry conglomerate." },
            { title: "Grizzly", url: "https://www.wearegrizzly.com", desc: "A premier corporate agency website showcasing stunning premium design." },
            { title: "Blue Stag", url: "https://www.bluestag.co.uk", desc: "A creative branding and digital design agency portfolio." },
            { title: "Ramotion", url: "https://www.ramotion.com", desc: "A sleek digital product agency site built for high performance." }
        ]
    },
    {
        category: "Healthcare (International)",
        projects: [
            { title: "Cleveland Clinic", url: "https://my.clevelandclinic.org", image: "/cleveland-clinic.png", desc: "World-class healthcare portal with advanced patient features." },
            { title: "Mayo Clinic", url: "https://www.mayoclinic.org", image: "/mayo-clinic.png", desc: "Trusted medical research and patient care network website." }
        ]
    },
    {
        category: "E-commerce (Global Brands)",
        projects: [
            { title: "Allbirds", url: "https://www.allbirds.com", image: "/allbirds.jpg", desc: "Sustainable footwear e-commerce built for seamless shopping." },
            { title: "Gymshark", url: "https://www.gymshark.com", image: "/gymshark.png", desc: "High-performance fitness apparel global e-commerce store." },
            { title: "MVMT", url: "https://www.mvmt.com", image: "/mvmt.png", desc: "Premium watches and accessories e-commerce destination." }
        ]
    }
];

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
        <main className={`${styles.page} ${(service.category === 'web-dev' || slug === 'web-dev') ? styles.darkTheme : ''}`}>
            <Header dark={false} />

            {/* Hero Section */}
            <section className={styles.hero}>
                {(service.category === 'web-dev' || slug === 'web-dev') && (
                    <div className={styles.heroBeamsContainer}>
                        <Beams
                            beamWidth={3}
                            beamHeight={25}
                            beamNumber={7}
                            lightColor="#12b6fd"
                            speed={8.6}
                            noiseIntensity={1.75}
                            scale={0.2}
                            rotation={30}
                            background="transparent"
                        />
                    </div>
                )}
                <div className="container">
                    <div className={styles.heroGrid}>
                        <div className={styles.heroContent}>
                            <ScrollAnimation direction="right">
                                <span className={styles.badge}>Services / {service.category ? service.category.replace("-", " ") : "Service"}</span>
                                <h1 className={styles.title}>{service.title}</h1>
                                <p className={styles.description}>{service.description}</p>
                                <div className={styles.heroActionButtons}>
                                    <Button href="/contact" size="lg">Get Free Strategy Call <ArrowRight size={20} /></Button>
                                    {(service.category === 'web-dev' || slug === 'web-dev') && (
                                    <Button href="/portfolio" variant="outline" size="lg">View Portfolio</Button>
                                    )}
                                </div>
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

            {/* Portfolio Section for Web Dev */}
            {(service.category === "web-dev" || slug === "web-dev") && (
                <section id="portfolio" className={styles.portfolioSection}>
                    <div className="container">
                        <div className={styles.portfolioHeader}>
                            <ScrollAnimation>
                                <h2>Our Portfolio</h2>
                                <p>Take a look at some of our recent website development work and global case studies.</p>
                            </ScrollAnimation>
                        </div>
                        
                        <div className={styles.portfolioCategoriesWrapper}>
                            {PORTFOLIO_CATEGORIES.map((categorySection, catIndex) => (
                                <div key={categorySection.category} className={styles.portfolioCategoryBlock}>
                                    <ScrollAnimation delay={0.1}>
                                        <h3 className={styles.categoryTitle}>{categorySection.category}</h3>
                                    </ScrollAnimation>
                                    <div className={styles.portfolioGrid}>
                                        {categorySection.projects.map((project, index) => (
                                            <ScrollAnimation key={project.url} delay={0.1 * (index % 3 + 1)}>
                                                <div className={styles.portfolioCard}>
                                                    <a href={project.url} target="_blank" rel="noopener noreferrer" className={styles.portfolioImageWrapper}>
                                                        <div className={styles.portfolioImage}>
                                                            {project.image ? (
                                                                <img src={project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                            ) : (
                                                                <div className={styles.portfolioIframeContainer}>
                                                                    <iframe 
                                                                        src={project.url} 
                                                                        title={project.title} 
                                                                        loading="lazy"
                                                                        className={styles.portfolioIframe}
                                                                        sandbox="allow-scripts allow-same-origin"
                                                                        tabIndex="-1"
                                                                    />
                                                                </div>
                                                            )}
                                                        </div>
                                                    </a>
                                                    <div className={styles.portfolioInfo}>
                                                        <h3>{project.title}</h3>
                                                        <p>{project.desc}</p>
                                                        <a href={project.url} target="_blank" rel="noopener noreferrer" className={styles.portfolioLink}>
                                                            View Website <ExternalLink size={16} />
                                                        </a>
                                                    </div>
                                                </div>
                                            </ScrollAnimation>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <ScrollAnimation>
                <ContactCTA />
            </ScrollAnimation>
            <Footer />
        </main>
    );
}
