import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactCTA from "@/components/ContactCTA";
import styles from "./CaseStudyDetail.module.css";
import { ArrowLeft, CheckCircle2, TrendingUp, Target, Users } from "lucide-react";
import Link from "next/link";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import { motion } from "framer-motion";

// Case study data
const caseStudiesData = {
    "1": {
        id: 1,
        title: "EcoDrive Enterprise",
        category: "SEO & Digital Strategy",
        result: "+240% Organic Traffic",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
        client: "EcoDrive Enterprise",
        industry: "Electric Vehicles",
        duration: "6 Months",
        challenge: "EcoDrive was struggling to rank for competitive keywords in the EV market and had minimal organic visibility despite having superior products.",
        solution: "We implemented a comprehensive SEO strategy focusing on technical optimization, content marketing, and high-authority link building.",
        results: [
            "240% increase in organic traffic",
            "First page rankings for 45+ target keywords",
            "150% increase in qualified leads",
            "35% reduction in cost per acquisition"
        ],
        approach: [
            "Comprehensive technical SEO audit and fixes",
            "Content strategy targeting buyer intent keywords",
            "Strategic link building campaign",
            "Local SEO optimization for dealership locations"
        ],
        testimonial: "The team's strategic approach to SEO transformed our online presence. We're now dominating search results in our industry.",
        testimonialAuthor: "Sarah Johnson, CMO at EcoDrive"
    },
    "2": {
        id: 2,
        title: "LuxFranchise Global",
        category: "PPC & Lead Generation",
        result: "4.5x ROAS Increase",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
        client: "LuxFranchise Global",
        industry: "Luxury Retail Franchise",
        duration: "8 Months",
        challenge: "Poor ROAS on Google Ads campaigns and inefficient budget allocation across 50+ franchise locations.",
        solution: "Implemented hyper-targeted PPC campaigns with location-specific landing pages and advanced bidding strategies.",
        results: [
            "4.5x improvement in ROAS",
            "60% reduction in cost per lead",
            "200% increase in qualified franchise inquiries",
            "90% of locations seeing positive ROI"
        ],
        approach: [
            "Granular campaign structure by location",
            "Advanced audience segmentation",
            "Dynamic landing page optimization",
            "Automated bidding with smart algorithms"
        ],
        testimonial: "Our franchise lead generation has never been stronger. The ROI speaks for itself.",
        testimonialAuthor: "Michael Chen, VP of Marketing"
    },
    "3": {
        id: 3,
        title: "TechFlow Systems",
        category: "Web Design & CRO",
        result: "12% Conversion Boost",
        image: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1200&auto=format&fit=crop",
        client: "TechFlow Systems",
        industry: "B2B SaaS",
        duration: "4 Months",
        challenge: "High traffic but low conversion rates on their main SaaS product pages.",
        solution: "Complete website redesign focused on user experience, clarity, and conversion optimization.",
        results: [
            "12% increase in overall conversion rate",
            "25% improvement in trial signups",
            "40% reduction in bounce rate",
            "Faster page load times (2.1s average)"
        ],
        approach: [
            "User research and heat map analysis",
            "A/B testing of key page elements",
            "Simplified conversion funnels",
            "Mobile-first responsive design"
        ],
        testimonial: "The new design not only looks amazing but converts like crazy. Best investment we made this year.",
        testimonialAuthor: "David Park, CEO"
    },
    "4": {
        id: 4,
        title: "StyleHub eCommerce",
        category: "Shopify SEO & PPC",
        result: "+180% Revenue Growth",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop",
        client: "StyleHub eCommerce",
        industry: "Fashion & Apparel",
        duration: "10 Months",
        challenge: "New Shopify store with zero brand awareness and intense competition in the fashion eCommerce space.",
        solution: "Combined SEO and PPC strategy with influencer marketing and conversion rate optimization.",
        results: [
            "180% revenue growth year-over-year",
            "$2.8M in total sales generated",
            "5.2x ROAS on paid campaigns",
            "Built 50k+ email subscriber list"
        ],
        approach: [
            "Product page SEO optimization",
            "Shopping ads and social commerce",
            "Influencer partnership campaigns",
            "Email marketing automation"
        ],
        testimonial: "From zero to seven figures in under a year. Couldn't have done it without this team.",
        testimonialAuthor: "Emma Rodriguez, Founder"
    },
    "5": {
        id: 5,
        title: "FreshMart Organics",
        category: "Amazon Marketing",
        result: "Top 3 Rankings in 90 Days",
        image: "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?q=80&w=1200&auto=format&fit=crop",
        client: "FreshMart Organics",
        industry: "Organic Food Products",
        duration: "3 Months",
        challenge: "Launching new product line on Amazon with no reviews or visibility in a saturated category.",
        solution: "Aggressive Amazon SEO, PPC campaigns, and strategic review generation program.",
        results: [
            "Top 3 ranking for main category keywords",
            "4.8 star average review rating",
            "300% increase in monthly sales",
            "ACoS reduced to 18%"
        ],
        approach: [
            "Amazon listing optimization",
            "Sponsored Products & Brands campaigns",
            "Amazon DSP retargeting",
            "Review generation strategy"
        ],
        testimonial: "We dominated our category faster than we ever imagined possible.",
        testimonialAuthor: "James Liu, Brand Manager"
    },
    "6": {
        id: 6,
        title: "UrbanFit Franchise",
        category: "Social Media & Branding",
        result: "+350% Instagram Engagement",
        image: "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?q=80&w=1200&auto=format&fit=crop",
        client: "UrbanFit Franchise",
        industry: "Fitness & Wellness",
        duration: "6 Months",
        challenge: "Low social media engagement and inconsistent branding across 30+ franchise locations.",
        solution: "Comprehensive social media strategy with branded content templates and community management.",
        results: [
            "350% increase in Instagram engagement",
            "120k new followers across platforms",
            "500+ user-generated content pieces",
            "40% increase in membership inquiries"
        ],
        approach: [
            "Brand guidelines and asset creation",
            "Content calendar and scheduling",
            "Influencer and ambassador program",
            "Paid social advertising campaigns"
        ],
        testimonial: "Our social presence is now our #1 lead generation channel. The transformation has been incredible.",
        testimonialAuthor: "Lisa Thompson, Marketing Director"
    },
    "7": {
        id: 7,
        title: "FinTech Solutions Ltd",
        category: "B2B Lead Generation",
        result: "50+ Qualified Leads/Month",
        image: "https://images.unsplash.com/photo-1560472355-536de3962603?q=80&w=1200&auto=format&fit=crop",
        client: "FinTech Solutions Ltd",
        industry: "Financial Technology",
        duration: "12 Months",
        challenge: "Long sales cycles and difficulty reaching C-level decision makers in enterprise companies.",
        solution: "Multi-channel B2B strategy combining LinkedIn ads, content marketing, and account-based marketing.",
        results: [
            "50+ qualified enterprise leads monthly",
            "$4.2M pipeline generated",
            "28% improvement in lead quality",
            "Shortened sales cycle by 35%"
        ],
        approach: [
            "LinkedIn advertising to C-suite",
            "Thought leadership content strategy",
            "Account-based marketing campaigns",
            "Marketing automation and lead scoring"
        ],
        testimonial: "The quality of leads has dramatically improved. We're closing bigger deals faster than ever.",
        testimonialAuthor: "Robert Kim, VP of Sales"
    }
};

export function generateStaticParams() {
    return Object.keys(caseStudiesData).map((id) => ({
        id: id,
    }));
}

export default async function CaseStudyDetail({ params }) {
    const { id } = await params;
    const caseStudy = caseStudiesData[id] || caseStudiesData["1"];

    if (!caseStudy) {
        return <div>Case study not found</div>;
    }

    return (
        <main className={styles.page}>
            <Header />

            {/* Hero Section */}
            <section className={styles.hero} style={{ backgroundImage: `url(${caseStudy.image})` }}>
                <div className={styles.heroOverlay}>
                    <div className="container">
                        <ScrollAnimation>
                            <Link href="/case-studies" className={styles.backLink}>
                                <ArrowLeft size={20} /> Back to Case Studies
                            </Link>
                            <span className={styles.category}>{caseStudy.category}</span>
                            <h1 className={styles.title}>{caseStudy.title}</h1>
                            <div className={styles.resultBadge}>{caseStudy.result}</div>
                        </ScrollAnimation>
                    </div>
                </div>
            </section>

            {/* Overview Section */}
            <section className={styles.overview}>
                <div className="container">
                    <div className={styles.overviewGrid}>
                        <ScrollAnimation className={styles.overviewItem} delay={0.1}>
                            <div className={styles.icon}><Target size={32} /></div>
                            <h3>Client</h3>
                            <p>{caseStudy.client}</p>
                        </ScrollAnimation>
                        <ScrollAnimation className={styles.overviewItem} delay={0.2}>
                            <div className={styles.icon}><Users size={32} /></div>
                            <h3>Industry</h3>
                            <p>{caseStudy.industry}</p>
                        </ScrollAnimation>
                        <ScrollAnimation className={styles.overviewItem} delay={0.3}>
                            <div className={styles.icon}><TrendingUp size={32} /></div>
                            <h3>Duration</h3>
                            <p>{caseStudy.duration}</p>
                        </ScrollAnimation>
                    </div>
                </div>
            </section>

            {/* Challenge & Solution */}
            <section className={styles.content}>
                <div className="container">
                    <div className={styles.contentGrid}>
                        <ScrollAnimation className={styles.contentBlock}>
                            <h2>The Challenge</h2>
                            <p>{caseStudy.challenge}</p>
                        </ScrollAnimation>
                        <ScrollAnimation className={styles.contentBlock} delay={0.2}>
                            <h2>Our Solution</h2>
                            <p>{caseStudy.solution}</p>
                        </ScrollAnimation>
                    </div>
                </div>
            </section>

            {/* Results */}
            <section className={styles.results}>
                <div className="container">
                    <ScrollAnimation>
                        <h2 className={styles.sectionTitle}>Key Results</h2>
                    </ScrollAnimation>
                    <div className={styles.resultsGrid}>
                        {caseStudy.results.map((result, index) => (
                            <ScrollAnimation key={index} delay={index * 0.1}>
                                <div className={styles.resultCard}>
                                    <CheckCircle2 className={styles.checkIcon} size={24} />
                                    <p>{result}</p>
                                </div>
                            </ScrollAnimation>
                        ))}
                    </div>
                </div>
            </section>

            {/* Approach */}
            <section className={styles.approach}>
                <div className="container">
                    <ScrollAnimation>
                        <h2 className={styles.sectionTitle}>Our Approach</h2>
                    </ScrollAnimation>
                    <div className={styles.approachList}>
                        {caseStudy.approach.map((step, index) => (
                            <ScrollAnimation key={index} delay={index * 0.1}>
                                <div className={styles.approachItem}>
                                    <span className={styles.stepNumber}>{index + 1}</span>
                                    <p>{step}</p>
                                </div>
                            </ScrollAnimation>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonial */}
            <section className={styles.testimonial}>
                <div className="container">
                    <ScrollAnimation>
                        <div className={styles.testimonialCard}>
                            <p className={styles.quote}>"{caseStudy.testimonial}"</p>
                            <p className={styles.author}>— {caseStudy.testimonialAuthor}</p>
                        </div>
                    </ScrollAnimation>
                </div>
            </section>

            <ScrollAnimation>
                <ContactCTA />
            </ScrollAnimation>
            <Footer />
        </main>
    );
}
