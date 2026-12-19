import incident from "./data/incident.cjs"

export const APP_LINK = "https://app.panoptic.xyz/"
export const primaryNavLink = incident.isEmergencyShutdown
  ? { to: "/", label: "Home" }
  : { to: "/earn", label: "Earn" }
