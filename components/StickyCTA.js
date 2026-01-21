import styles from "./StickyCTA.module.css";
import Link from "next/link";
import Image from "next/image";
import { MessageSquare } from "lucide-react";

const StickyCTA = () => {
    return (
        <div className={styles.stickyCTA}>
            <Link href="/contact" className={styles.ctaButton}>
                <div className={styles.avatarWrapper}>
                    {/* Using a placeholder-like circle with an icon if no image, but the user requested an avatar */}
                    <div className={styles.avatar}>
                        <div className={styles.pulse}></div>
                        <Image
                            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
                            alt="Consultant"
                            className={styles.avatarImg}
                            width={32}
                            height={32}
                        />
                    </div>
                </div>
                <div className={styles.text}>
                    <span className={styles.label}>Get your free proposal!</span>
                </div>
            </Link>
        </div>
    );
};

export default StickyCTA;
