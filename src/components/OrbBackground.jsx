import React, { useEffect } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";

export default function OrbBackground({ progress = 0 }) {
  // create a framer motion value and keep it in sync with numeric prop
  const prog = useMotionValue(progress);
  useEffect(() => prog.set(progress), [progress, prog]);

  // map [0..1] motion value to px offsets for orbs
  const y1 = useTransform(prog, [0, 1], [0, 200]);
  const y2 = useTransform(prog, [0, 1], [0, -200]);

  return (
    <>
      <motion.div
        className="gradient-bg"
        style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}
      />
      <motion.div
        className="orb orb-1"
        style={{
          y: y1,
          position: "fixed",
          top: "-150px",
          right: "-150px",
          width: 500,
          height: 500,
          borderRadius: "50%",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />
      <motion.div
        className="orb orb-2"
        style={{
          y: y2,
          position: "fixed",
          bottom: "-150px",
          left: "-150px",
          width: 500,
          height: 500,
          borderRadius: "50%",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />
    </>
  );
}
