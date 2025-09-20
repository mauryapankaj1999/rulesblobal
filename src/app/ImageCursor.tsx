"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ImageCursor = ({ imageUrl, visible }: { imageUrl: string; visible: boolean }) => {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.img
          src={imageUrl}
          alt="cursor-img"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            x: pos.x + 20,
            y: pos.y + 20,
            opacity: 1,
            scale: 1,
          }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          style={{
            position: "fixed",
            width: 120,
            height: 120,
            objectFit: "cover",
            zIndex: 1000,
            pointerEvents: "none",
            borderRadius: "12px",
          }}
        />
      )}
    </AnimatePresence>
  );
};

export default ImageCursor;
