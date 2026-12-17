import React from "react";
import { motion } from "framer-motion";
import entities from "../../../data/entities.cjs";
import "./MechanismSection.css";

export default function MechanismSection() {
  return (
    <section className="mechanism-section">
      <div className="mechanism-container">
        <motion.div
          className="section-eyebrow"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          How it works
        </motion.div>
        <motion.h2
          className="section-title mechanism-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          Your AMM liquidity is the option.
        </motion.h2>
        <motion.p
          className="section-desc mechanism-desc"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {entities.description}.
          <br/><br/>
          When you sell a covered call, you choose a price range where you’re
          willing to sell your tokens. As the price rises through that range,
          your tokens gradually convert into the other asset in the pair.
          If the price falls back through the range, the mix shifts back too.
        </motion.p>
      </div>
    </section>
  );
}
