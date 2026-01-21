import { ArrowRight, Sparkles } from "lucide-react";
import styles from "./FloatingCTA.module.css";
import Link from "next/link";
import Image from "next/image";

const FloatingCTA = () => {
    return (
        <div className={styles.container}>
            <Link href="/contact" className={styles.floatingCTA}>
                <div className={styles.avatars}>
                    <Image src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Team 1" className={styles.avatarImg} width={32} height={32} />
                    <Image src="https://api.dicebear.com/7.x/avataaars/svg?seed=Aria" alt="Team 2" className={styles.avatarImg} width={32} height={32} />
                    <div className={styles.onlineStatus}></div>
                </div>

                <div className={styles.content}>
                    <div className={styles.topRow}>
                        <Sparkles size={12} className={styles.sparkleIcon} />
                        <span className={styles.badge}>Live Strategy Session</span>
                    </div>
                    <span className={styles.title}>Get Free Proposal</span>
                </div>

                <div className={styles.arrowBox}>
                    <ArrowRight size={18} />
                </div>
            </Link>
        </div>
    );
};

export default FloatingCTA;
