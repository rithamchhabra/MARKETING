import {
    Megaphone, Globe
} from "lucide-react";

export const SERVICE_CATEGORIES = [
    {
        id: "web-dev",
        title: "Website Development",
        icon: Globe,
        services: [
            { id: "custom-website-design", title: "Custom Website Design" },
            { id: "e-commerce-development", title: "E-Commerce Development" },
            { id: "landing-page-optimization", title: "Landing Page Design" },
            { id: "wordpress-development", title: "WordPress Development" },
            { id: "website-maintenance", title: "Website Maintenance" }
        ]
    },
    {
        id: "ads-management",
        title: "Performance Marketing",
        icon: Megaphone,
        services: [
            { id: "google-ads-management", title: "Google Ads Management" },
            { id: "facebook-instagram-ads", title: "Meta (Facebook & Insta) Ads" },
            { id: "youtube-advertising", title: "YouTube Advertising" },
            { id: "ppc-strategy", title: "PPC Strategy & Setup" },
            { id: "lead-generation-ads", title: "Lead Generation Campaigns" }
        ]
    }
];

// Helper to generate standard details for services to ensure full coverage
const generateDetail = (title, category, specifics = {}) => ({
    category,
    title,
    description: specifics.description || `Professional ${title} to scale your business and drive measurable ROI.`,
    whatIsIt: specifics.whatIsIt || `A comprehensive ${title.toLowerCase()} service designed to enhance your digital presence and achieve specific business objectives through proven methodologies.`,
    whoIsItFor: specifics.whoIsItFor || "Businesses and entrepreneurs looking to scale their online presence and increase revenue.",
    approach: specifics.approach || [
        "Strategy & Planning",
        "Setup & Implementation",
        "Daily Optimization",
        "Performance Reporting"
    ],
    tools: specifics.tools || ["Google Ads", "Meta Ads Manager", "GA4", "Search Console"],
    results: specifics.results || "Significant increase in quality leads and measurable improvement in conversion rates."
});

// Detailed content for all services
export const SERVICE_DETAILS = {
    // Web Dev
    "custom-website-design": generateDetail("Custom Website Design", "web-dev", {
        description: "Modern, responsive, and high-converting websites tailored to your brand.",
        tools: ["Figma", "Next.js", "React", "Tailwind CSS"]
    }),
    "e-commerce-development": generateDetail("E-Commerce Development", "web-dev", {
        description: "Full-scale online stores built for seamless shopping experiences.",
        tools: ["Shopify", "WooCommerce", "Stripe", "Razorpay"]
    }),
    "landing-page-optimization": generateDetail("Landing Page Design", "web-dev", {
        description: "High-converting landing pages designed specifically for your ad campaigns."
    }),
    "wordpress-development": generateDetail("WordPress Development", "web-dev", {
        description: "Flexible and easy-to-manage WordPress websites with custom themes."
    }),
    "website-maintenance": generateDetail("Website Maintenance", "web-dev", {
        description: "Regular updates, security patches, and performance optimizations for your site."
    }),

    // Ads Management
    "google-ads-management": generateDetail("Google Ads Management", "ads-management", {
        description: "Targeted search and display ads to capture high-intent customers.",
        tools: ["Google Keyword Planner", "Google Ads Editor", "Looker Studio"]
    }),
    "facebook-instagram-ads": generateDetail("Meta (Facebook & Insta) Ads", "ads-management", {
        description: "Creative and data-driven Meta ads to reach your ideal audience.",
        tools: ["Meta Ads Manager", "FB Pixel", "Conversion API"]
    }),
    "youtube-advertising": generateDetail("YouTube Advertising", "ads-management", {
        description: "Engaging video ads to build brand awareness and drive traffic."
    }),
    "ppc-strategy": generateDetail("PPC Strategy & Setup", "ads-management", {
        description: "Comprehensive audits and structural setups for long-term ad success."
    }),
    "lead-generation-ads": generateDetail("Lead Generation Campaigns", "ads-management", {
        description: "Specialized campaigns focused on gathering high-quality business leads."
    }),

    // Category Level Details
    "web-dev": generateDetail("Website Development", "web-dev", {
        description: "High-performance, modern websites and e-commerce stores built to convert visitors into customers.",
        tools: ["Next.js", "React", "Node.js", "Tailwind CSS", "Figma"]
    }),
    "ads-management": generateDetail("Performance Marketing", "ads-management", {
        description: "Strategic advertising campaigns on Meta and Google to drive high-quality leads and sales for your business.",
        tools: ["Google Ads Manager", "Meta Ads Manager", "Google Analytics 4", "Tag Manager"]
    })
};
