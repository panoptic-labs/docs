import React from "react";
import Layout from "@theme/Layout";
import "@fontsource-variable/dm-sans";
import incident from "../data/incident.cjs";
import styles from "./IncidentUpdate.module.css";

export default function IncidentUpdate() {
  return (
    <Layout title={incident.title} description={incident.description} purpleMode={false}>
      <main className={styles.notice}>
        <article>
          <div className={styles.status}>V2 markets paused</div>
          <h1>{incident.title}</h1>
          <p>
            We are actively investigating a{" "}
            <a href={incident.updateUrl} target="_blank" rel="noopener noreferrer">
              security incident
            </a>{" "}
            affecting Panoptic V2.
          </p>
          {incident.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </article>
      </main>
    </Layout>
  );
}
