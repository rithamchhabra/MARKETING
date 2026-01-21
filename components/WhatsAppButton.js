import Image from "next/image";
import styles from "./WhatsAppButton.module.css";
import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
    const whatsappNumber = "917089988960";
    const message = encodeURIComponent("Hello MarketingNiti, I&apos;m interested in your services!");
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

    return (
        <div className={styles.container}>
            <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.whatsappFloat}
                aria-label="Chat on WhatsApp"
            >
                <div className={styles.avatars}>
                    <Image src="https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka" alt="Support" className={styles.avatarImg} width={40} height={40} />
                    <div className={styles.onlineStatus}></div>
                </div>

                <div className={styles.content}>
                    <div className={styles.topRow}>
                        <span className={styles.badge}>Support Online</span>
                    </div>
                    <span className={styles.title}>Chat with us</span>
                </div>

                <div className={styles.whatsappIconBox}>
                    <MessageCircle size={18} />
                </div>
            </a>
        </div>
    );
};

export default WhatsAppButton;
