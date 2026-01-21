"use client";

import { motion } from "framer-motion";

export default function ScrollAnimation({
    children,
    className = "",
    delay = 0,
    duration = 0.5,
    direction = "up", // 'up', 'down', 'left', 'right', 'none'
    viewport = { once: true, margin: "-50px" },
}) {
    const variants = {
        hidden: {
            opacity: 0,
            y: direction === "up" ? 40 : direction === "down" ? -40 : 0,
            x: direction === "left" ? 40 : direction === "right" ? -40 : 0,
        },
        visible: {
            opacity: 1,
            y: 0,
            x: 0,
            transition: {
                duration: duration,
                delay: delay,
                ease: [0.25, 0.46, 0.45, 0.94], // easeOutQuad-like curve
            },
        },
    };

    if (direction === "none") {
        variants.hidden = { opacity: 0 };
    }

    return (
        <motion.div
            className={className}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={variants}
        >
            {children}
        </motion.div>
    );
}
