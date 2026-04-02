import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InfiniteMenu from "@/components/ui/InfiniteMenu";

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
            { title: "Grizzly", url: "https://www.wearegrizzly.com", desc: "Cutting-edge creative agency site featuring bold typography and disruptive visual design to showcase brand identity." },
            { title: "Blue Stag", url: "https://www.bluestag.co.uk", desc: "A creative branding agency portfolio that combines playful interactions with corporate professionalism." },
            { title: "Ramotion", url: "https://www.ramotion.com", desc: "Digital product design studio showcase, focusing on high-end interface aesthetics and technical excellence." }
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

// Flatten all projects into a single items array for the menu
const allItems = PORTFOLIO_CATEGORIES.flatMap(cat => 
    cat.projects.map(p => {
        // Use the WordPress mshots API for live website screenshots if no manual image is provided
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
        <div style={{ background: '#000', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Header dark />
            
            <main style={{ flex: 1, position: 'relative', height: 'calc(100vh - 80px)' }}>
                <div style={{ 
                    position: 'absolute', 
                    top: '2rem', 
                    left: '0', 
                    right: '0', 
                    zIndex: 10, 
                    textAlign: 'center',
                    pointerEvents: 'none'
                }}>
                    <h1 style={{ 
                        color: 'white', 
                        fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', 
                        fontWeight: 800,
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        opacity: 0.8
                    }}>
                        Global Portfolio
                    </h1>
                </div>
                
                <InfiniteMenu items={allItems} scale={1.2} />
            </main>
            
            <Footer />
        </div>
    );
}
