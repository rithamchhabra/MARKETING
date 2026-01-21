import styles from "./Button.module.css";
import Link from "next/link";

const Button = ({ children, href, variant = "primary", size = "md", className = "", ...props }) => {
    const buttonClasses = `${styles.button} ${styles[variant]} ${styles[size]} ${className}`;

    if (href) {
        return (
            <Link href={href} className={buttonClasses} {...props}>
                {children}
            </Link>
        );
    }

    return (
        <button className={buttonClasses} {...props}>
            {children}
        </button>
    );
};

export default Button;
