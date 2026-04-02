import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactCTA from "@/components/ContactCTA";
import styles from "./Blog.module.css";
import Link from "next/link";
import { Calendar, User, ArrowRight } from "lucide-react";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import { BLOG_POSTS } from "@/constants/blog";

export const metadata = {
    title: "Blog & Insights | Marketing Niti",
    description: "Expert marketing analysis, industry trends, and data-driven guides to help you master the digital landscape.",
    openGraph: {
        title: "Marketing Intelligence - Marketing Niti Blog",
        description: "Stay ahead with the latest digital marketing trends, SEO strategies, and AI insights.",
    },
};

export default function BlogPage() {
    return (
        <main className={styles.page}>
            <Header />
            
            {/* JSON-LD Schema for AEO */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Blog",
                        "name": "Marketing Niti Blog",
                        "description": "Expert digital marketing insights and trends.",
                        "publisher": {
                            "@type": "Organization",
                            "name": "Marketing Niti",
                            "logo": {
                                "@type": "ImageObject",
                                "url": "https://marketingniti.com/logo.png"
                            }
                        }
                    })
                }}
            />

            <section className={styles.hero}>
                <div className="container">
                    <span className={styles.badge}>Insights</span>
                    <h1 className={styles.title}>
                        Marketing <span className="text-gradient">Intelligence</span>
                    </h1>
                    <p className={styles.description}>
                        Expert analysis, industry trends, and data-driven guides to help you master the digital landscape.
                    </p>
                </div>
            </section>

            <section className={styles.gridSection}>
                <div className="container">
                    <div className={styles.grid}>
                        {BLOG_POSTS.map((post, index) => (
                            <ScrollAnimation key={post.id} delay={0.1 * (index % 4)}>
                                <article className={styles.postCard}>
                                    <div className={styles.imageWrapper}>
                                        <img src={post.image} alt={post.title} className={styles.image} loading="lazy" />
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
                                </article>
                            </ScrollAnimation>
                        ))}
                    </div>
                </div>
            </section>

            <ScrollAnimation>
                <ContactCTA />
            </ScrollAnimation>
            <Footer />
        </main>
    );
}
