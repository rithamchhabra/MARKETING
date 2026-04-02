import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InfiniteMenu from "@/components/ui/InfiniteMenu";
import styles from "./Portfolio.module.css";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import { ExternalLink, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";

const PORTFOLIO_CATEGORIES = [
    {
        category: "Featured Projects",
        projects: [
            { title: "Baithak Cafe", url: "https://baithakcafe.marketingniti.com", desc: "A premium digital experience for a boutique cafe, featuring real-time menu browsing and a seamless reservation interface." },
            { title: "Aatha Cloud Kitchen", url: "https://aathacloudkitchen.marketingniti.com", desc: "A high-conversion platform for modern cloud kitchens, optimizing order flow and brand storytelling." },
            { title: "One Spoon", url: "https://onespoon.marketingniti.com", desc: "A vibrant, performance-focused portal for culinary brands, designed to showcase visual menus and drive customer engagement." },
        ]
    },
    {
        category: "Hospitality & Luxury Resorts",
        projects: [
            { title: "Niramaya", url: "https://www.niramaya.com.au/", desc: "A world-class wellness retreat website blending immersive brand visuals with a high-end booking ecosystem." },
            { title: "RAAS Hotels", url: "https://www.raashotels.com/", desc: "Boutique hospitality brand site that masterfully bridges cultural heritage with modern luxury digital standards." },
            { title: "Postcard Resorts", url: "https://www.postcardresorts.com/", desc: "A premium travel destination platform designed for the ultra-luxury market with high-fidelity storytelling." }
        ]
    },
    {
        category: "Finance & Real Estate",
        projects: [
            { title: "Asset Class", url: "https://www.assetclass.com/", desc: "Enterprise-grade wealth management and investment portal focusing on trust, clarity, and real-time data insights." },
            { title: "OneNivesh", url: "https://onenivesh.com", image: "/onenivesh.png", desc: "Comprehensive financial planning and stock advisory hub, designed for secure user interaction and professional service delivery." },
            { title: "Purvest", url: "https://purvest.com", desc: "Modern corporate platform for real estate and investment services, emphasizing transparency and market authority." },
            { title: "Laurel Finserv", url: "https://laurelfinserv.com", desc: "Full-stack financial services portal featuring client-centric navigation and enterprise-level security standards." },
        ]
    },
    {
        category: "Corporate & Industrial",
        projects: [
            { title: "PCL Construction", url: "https://www.pcl.com/ca/en", desc: "A global construction leader's digital infrastructure, highlighting multi-billion dollar projects and industrial expertise." },
            { title: "Triveni Group", url: "https://www.trivenigroup.com/", desc: "Industrial conglomerate hub for engineering, power, and sugar industries, built for B2B global standard engagement." },
            { title: "Blue Stag", url: "https://www.bluestag.co.uk", desc: "A creative branding agency portfolio that combines playful interactions with corporate professionalism." }
        ]
    },
    {
        category: "Healthcare & Wellness",
        projects: [
            { title: "Cleveland Clinic", url: "https://my.clevelandclinic.org", image: "/cleveland-clinic.png", desc: "Global healthcare leader portal, managing complex patient data and medical appointments with world-class UI/UX." },
            { title: "Mayo Clinic", url: "https://www.mayoclinic.org", image: "/mayo-clinic.png", desc: "The definitive medical resource platform, designed for reliability, accessibility, and high-volume clinical traffic." }
        ]
    },
    {
        category: "E-commerce (Global Brands)",
        projects: [
            { title: "Allbirds", url: "https://www.allbirds.com", image: "/allbirds.jpg", desc: "Sustainable retail giant's e-commerce ecosystem, optimizing the path-to-purchase with eco-conscious brand storytelling." },
            { title: "Gymshark", url: "https://www.gymshark.com", image: "/gymshark.png", desc: "Global fitness apparel powerhouse, featuring high-scale storefront architecture and community-driven brand engagement." },
            { title: "MVMT", url: "https://www.mvmt.com", image: "/mvmt.png", desc: "Pioneer in direct-to-consumer luxury retail, focusing on minimal design and high-conversion e-commerce funnels." }
        ]
    }
];

// Flatten for the Hero menu
const allItems = PORTFOLIO_CATEGORIES.flatMap(cat => 
    cat.projects.map(p => {
        const screenshotUrl = p.image || `https://s0.wp.com/mshots/v1/${encodeURIComponent(p.url)}?w=800&h=800`;
        return {
            image: screenshotUrl,
            link: p.url,
            title: p.title,
            description: p.desc
        };
    })
);

export const metadata = {
  title: "Portfolio | Marketing Niti",
  description: "Explore our diverse portfolio of high-end web development projects and global brand collaborations."
};

export default function PortfolioPage() {
    return (
        <div className={styles.portfolio}>
            <Header dark />
            
            {/* Interactive Hero Section */}
            <section className={styles.hero}>
                <div className={styles.heroTitleContainer}>
                    <h1 className={styles.heroTitle}>Global Portfolio</h1>
                </div>
                <InfiniteMenu items={allItems} scale={typeof window !== 'undefined' && window.innerWidth < 1024 ? 0.75 : 1.2} />
            </section>

            {/* Categorized Projects Section */}
            <section className={styles.featuredSection}>
                <div className="container">
                    <ScrollAnimation className={styles.sectionHeader}>
                        <h2>Featured Projects</h2>
                        <p>A comprehensive look at our diverse expertise across various global industries and technical domains.</p>
                    </ScrollAnimation>

                    <div className={styles.categoriesWrapper}>
                        {PORTFOLIO_CATEGORIES.map((catBlock, catIndex) => (
                            <div key={catBlock.category} className={styles.categoryBlock}>
                                <ScrollAnimation delay={0.1}>
                                    <h3 className={styles.categoryTitle}>{catBlock.category}</h3>
                                </ScrollAnimation>
                                
                                <div className={styles.projectGrid}>
                                    {catBlock.projects.map((project, index) => (
                                        <ScrollAnimation key={project.url} delay={0.1 * (index % 3 + 1)}>
                                            <div className={styles.projectCard}>
                                                <a href={project.url} target="_blank" rel="noopener noreferrer" className={styles.imageWrapper}>
                                                    {project.image ? (
                                                        <img src={project.image} alt={project.title} className={styles.projectImage} />
                                                    ) : (
                                                        <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
                                                             <iframe 
                                                                src={project.url} 
                                                                title={project.title} 
                                                                style={{ border: 'none', width: '400%', height: '400%', transform: 'scale(0.25)', transformOrigin: 'top left', position: 'absolute', top: 0, left: 0 }}
                                                                loading="lazy"
                                                                sandbox="allow-scripts allow-same-origin"
                                                            />
                                                            <div className={styles.iframeOverlay} />
                                                        </div>
                                                    )}
                                                </a>
                                                <div className={styles.projectInfo}>
                                                    <h3>{project.title}</h3>
                                                    <p>{project.desc}</p>
                                                    <a href={project.url} target="_blank" rel="noopener noreferrer" className={styles.viewButton}>
                                                        View Live Site <ExternalLink size={18} />
                                                    </a>
                                                </div>
                                            </div>
                                        </ScrollAnimation>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                    
                    <ScrollAnimation className={styles.sectionHeader} style={{ marginTop: '4rem' }}>
                        <Button href="/contact" size="lg">Start Your Project With Us <ArrowRight size={20} /></Button>
                    </ScrollAnimation>
                </div>
            </section>
            
            <Footer />
        </div>
    );
}
