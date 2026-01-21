"use client";

import { useState } from "react";
import Button from "./ui/Button";
import styles from "./ContactForm.module.css";
import { Send, CheckCircle } from "lucide-react";

export default function ContactForm() {
    const [status, setStatus] = useState("");
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        businessType: "",
        service: "",
        message: ""
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus("sending");

        // Construct the WhatsApp message
        const whatsappMessage = `*New Proposal Request from MarketingNiti*
---------------------------------------
*Name:* ${formData.name}
*Email:* ${formData.email}
*Phone:* ${formData.phone}
*Business:* ${formData.businessType}
*Service:* ${formData.service}
*Message:* ${formData.message}
---------------------------------------`;

        const whatsappNumber = "917089988960";
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        // Open WhatsApp in a new tab
        window.open(whatsappUrl, "_blank");

        // Show success message on the site as well
        setTimeout(() => {
            setStatus("success");
        }, 1000);
    };

    if (status === "success") {
        return (
            <div className={styles.successMessage}>
                <CheckCircle size={64} color="hsl(var(--primary))" />
                <h3>Request Received!</h3>
                <p>Our strategy team will review your requirements and reach out within 24 hours.</p>
                <Button onClick={() => setStatus("")}>Send Another Request</Button>
            </div>
        );
    }

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.grid}>
                <div className={styles.field}>
                    <label className={styles.label}>Full Name</label>
                    <input
                        className={styles.input}
                        type="text"
                        placeholder="John Doe"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                </div>
                <div className={styles.field}>
                    <label className={styles.label}>Work Email</label>
                    <input
                        className={styles.input}
                        type="email"
                        placeholder="john@company.com"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                </div>
                <div className={styles.field}>
                    <label className={styles.label}>Phone Number</label>
                    <input
                        className={styles.input}
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                </div>
                <div className={styles.field}>
                    <label className={styles.label}>Business Type</label>
                    <select
                        className={styles.select}
                        required
                        value={formData.businessType}
                        onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                    >
                        <option value="">Select Option</option>
                        <option value="enterprise">Enterprise</option>
                        <option value="franchise">Franchise</option>
                        <option value="smb">SMB / Startup</option>
                        <option value="ecommerce">eCommerce</option>
                    </select>
                </div>
                <div className={styles.fieldFull}>
                    <label className={styles.label}>Service Interested In</label>
                    <select
                        className={styles.select}
                        required
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    >
                        <option value="">Select Service</option>
                        <option value="web-dev">Website Development</option>
                        <option value="ads-management">Ad Running (Paid Ads)</option>
                        <option value="both">Both Services</option>
                    </select>
                </div>
                <div className={styles.fieldFull}>
                    <label className={styles.label}>Project Details</label>
                    <textarea
                        className={styles.textarea}
                        placeholder="Tell us about your goals..."
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                </div>
            </div>
            <Button type="submit" size="lg" className={styles.submitBtn} disabled={status === "sending"}>
                {status === "sending" ? "Sending..." : "Get Your Free Proposal"} <Send size={20} />
            </Button>
        </form>
    );
}
