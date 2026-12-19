import React from 'react';
import Link from '@docusaurus/Link';
import incident from '../../data/incident.cjs';
import styles from './styles.module.css'

export default function MDXA(props) {
  if (incident.isEmergencyShutdown && /^(?:(?:https?:)?\/\/app\.panoptic\.xyz|\/earn)(?:[/?#]|$)/i.test(props.href)) {
    return <>{props.children}</>;
  }
  return <Link className={styles.link} {...props} />;
}
