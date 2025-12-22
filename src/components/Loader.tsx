import React from 'react';
import { motion } from 'framer-motion';
import '../styles/loader.css';
export function Loader() {
  return <motion.div className="loader-container" initial={{
    opacity: 1
  }} animate={{
    opacity: 1
  }} exit={{
    opacity: 0
  }} transition={{
    duration: 0.6
  }}>
      <div className="loader" />
    </motion.div>;
}
