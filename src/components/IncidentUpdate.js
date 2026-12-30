import React from "react";
import Link from "@docusaurus/Link";
import Layout from "@theme/Layout";
import "@fontsource-variable/dm-sans";
import incident from "../data/incident.cjs";
import styles from "./IncidentUpdate.module.css";

// The home page passes its restored sections as children; Earn pages show only the notice.
export default function IncidentUpdate({ children }) {
  return (
    <Layout title={incident.isEmergencyWithdraw ? incident.withdrawalTitle : incident.title}
      description={incident.isEmergencyWithdraw ? incident.withdrawalDescription : incident.description} purpleMode={false}>
      <main className={styles.page}>
        <div className={styles.notice} data-incident-notice>
          <article>
            {incident.isEmergencyWithdraw ? (
              <>
                <div className={styles.status}>Panoptic V2 update</div>
                <h1>{incident.withdrawalTitle}</h1>
                <p>{incident.withdrawalDescription}</p>
                <div className={styles.actions}>
                  <a href={incident.portfolioUrl} className={styles.cta}>Go to portfolio →</a>
                  <Link to={incident.postMortemUrl} className={styles.secondary}>Read the post-mortem</Link>
                </div>
                <h2>What happened</h2>
                <p>{incident.background}</p>
              </>
            ) : (
              <>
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
              </>
            )}
          </article>
        </div>
        {children}
      </main>
    </Layout>
  );
}
