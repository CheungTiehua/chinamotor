"use client";

import { motion, type Variants } from "framer-motion";

const drawVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (delay: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: { duration: 1.2, delay, ease: "easeInOut" as const },
  }),
};

const fadeScale: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (delay: number) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, delay, ease: "easeOut" as const },
  }),
};

export default function ProtectionIllustration() {
  return (
    <svg
      viewBox="0 0 500 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-lg"
      role="img"
      aria-label="3-Layer Protection System"
    >
      <title>3-Layer Protection System</title>
      {/* Layer 1 */}
      <motion.rect
        x="40" y="20" width="420" height="360" rx="24"
        stroke="#0A438A" strokeWidth="3" strokeDasharray="12 6"
        fill="none"
        variants={drawVariants}
        initial="hidden"
        whileInView="visible"
        custom={0}
        viewport={{ once: true }}
      />
      <motion.text
        x="250" y="48" textAnchor="middle"
        fill="#0A438A" fontSize="13" fontWeight="600" fontFamily="sans-serif"
        variants={fadeScale}
        initial="hidden"
        whileInView="visible"
        custom={0.3}
        viewport={{ once: true }}
      >
        Layer 1: Pure Buyer&apos;s Agent &mdash; 100% Transparency
      </motion.text>

      {/* Layer 2 */}
      <motion.rect
        x="100" y="80" width="300" height="240" rx="16"
        stroke="#0A438A" strokeWidth="2.5"
        fill="none"
        variants={drawVariants}
        initial="hidden"
        whileInView="visible"
        custom={0.6}
        viewport={{ once: true }}
      />
      <motion.text
        x="250" y="104" textAnchor="middle"
        fill="#0A438A" fontSize="12" fontWeight="600" fontFamily="sans-serif"
        variants={fadeScale}
        initial="hidden"
        whileInView="visible"
        custom={0.9}
        viewport={{ once: true }}
      >
        Layer 2: Sovereign Pre-Compensation
      </motion.text>

      {/* Gavel icon */}
      <motion.g
        variants={fadeScale}
        initial="hidden"
        whileInView="visible"
        custom={1.1}
        viewport={{ once: true }}
      >
        <rect x="220" y="120" width="60" height="8" rx="2" fill="#0A438A" />
        <rect x="240" y="128" width="20" height="40" rx="2" fill="#0A438A" />
        <rect x="230" y="168" width="40" height="8" rx="2" fill="#0A438A" />
      </motion.g>

      {/* Layer 3 */}
      <motion.circle
        cx="250" cy="260" r="60"
        stroke="#0A438A" strokeWidth="2"
        fill="none"
        variants={drawVariants}
        initial="hidden"
        whileInView="visible"
        custom={1.2}
        viewport={{ once: true }}
      />
      <motion.text
        x="250" y="234" textAnchor="middle"
        fill="#0A438A" fontSize="11" fontWeight="600" fontFamily="sans-serif"
        variants={fadeScale}
        initial="hidden"
        whileInView="visible"
        custom={1.5}
        viewport={{ once: true }}
      >
        Layer 3: Crowdsourced
      </motion.text>
      <motion.text
        x="250" y="250" textAnchor="middle"
        fill="#0A438A" fontSize="11" fontWeight="600" fontFamily="sans-serif"
        variants={fadeScale}
        initial="hidden"
        whileInView="visible"
        custom={1.6}
        viewport={{ once: true }}
      >
        Expert Network
      </motion.text>

      {/* Network nodes */}
      {[
        { cx: 250, cy: 290 },
        { cx: 220, cy: 270 },
        { cx: 280, cy: 270 },
        { cx: 235, cy: 305 },
        { cx: 265, cy: 305 },
      ].map((node, i) => (
        <motion.circle
          key={i}
          cx={node.cx} cy={node.cy} r="6"
          fill="#0A438A"
          variants={fadeScale}
          initial="hidden"
          whileInView="visible"
          custom={1.8 + i * 0.1}
          viewport={{ once: true }}
        />
      ))}

      {/* Connecting lines */}
      {[
        [250, 290, 220, 270],
        [250, 290, 280, 270],
        [220, 270, 235, 305],
        [280, 270, 265, 305],
        [220, 270, 280, 270],
      ].map((line, i) => (
        <motion.line
          key={i}
          x1={line[0]} y1={line[1]} x2={line[2]} y2={line[3]}
          stroke="#0A438A" strokeWidth="1" opacity="0.4"
          variants={drawVariants}
          initial="hidden"
          whileInView="visible"
          custom={2.0 + i * 0.1}
          viewport={{ once: true }}
        />
      ))}

      {/* Status badge */}
      <motion.rect
        x="155" y="340" width="190" height="30" rx="15"
        fill="#0A438A"
        variants={fadeScale}
        initial="hidden"
        whileInView="visible"
        custom={2.4}
        viewport={{ once: true }}
      />
      <motion.text
        x="250" y="360" textAnchor="middle"
        fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="sans-serif"
        variants={fadeScale}
        initial="hidden"
        whileInView="visible"
        custom={2.6}
        viewport={{ once: true }}
      >
        CHINAMOTOR CERTIFIED
      </motion.text>
    </svg>
  );
}
