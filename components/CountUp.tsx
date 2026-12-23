"use client";

import { useEffect, useState } from "react";
import { motion, animate } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(value);
  const numeric = value.match(/([0-9]+\.?[0-9]*)/)?.[1];

  useEffect(() => {
    if (!inView || !numeric) return;
    const number = Number(numeric);
    const suffix = value.replace(numeric, "");
    const controls = animate(0, number, {
      duration: 1.2,
      ease: "easeOut",
      onUpdate: (latest) => {
        const rounded = number >= 100 ? Math.round(latest) : Number(latest.toFixed(1));
        setDisplay(`${rounded}${suffix}`);
      }
    });

    return () => controls.stop();
  }, [inView, value, numeric]);

  return (
    <motion.span ref={ref} className="text-sm text-text">
      {inView && numeric ? display : value}
    </motion.span>
  );
}
