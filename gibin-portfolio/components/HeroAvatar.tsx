import Image from "next/image";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import styles from "./HeroAvatar.module.css";

const spring = { stiffness: 170, damping: 19 };

export default function HeroAvatar() {
  const reducedMotion = useReducedMotion();
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);

  function resetTilt() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <div
      className={styles.avatar}
      onPointerMove={event => {
        if (reducedMotion || event.pointerType === "touch") return;
        const bounds = event.currentTarget.getBoundingClientRect();
        rotateX.set((0.5 - (event.clientY - bounds.top) / bounds.height) * 14);
        rotateY.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 20);
      }}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
    >
      <motion.span
        className={styles.figure}
        style={reducedMotion ? {} : { rotateX, rotateY }}
      >
        <Image
          className={styles.image}
          src="/gibin-avatar.webp"
          width={896}
          height={896}
          alt=""
          draggable={false}
          priority
          unoptimized
        />
      </motion.span>
    </div>
  );
}
