import React from "react";
import Head from "@docusaurus/Head";
import Link from "@docusaurus/Link";
import { useLocation } from "@docusaurus/router";
import FloatingLogos from "../animations/FloatingLogos";
import Layout from "@theme/Layout";

const origin = "https://panoptic.xyz";

export default function EarnLayout({ title, description, label, updated, image, className, children }) {
  const path = useLocation().pathname.replace(/\/$/, "");
  const canonical = origin + path;
  const crumbs = [["Home", "/"], ["Earn", "/earn"]];
  if (label) crumbs.push([label, path]);
  const preview = origin + (image || "/img/website-banner.png?v=2");
  const alt = image ? "Panoptic Earn on " + label + " with a purple selling range" : "Panoptic";
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage", url: canonical, name: title, description,
        dateModified: updated, image: preview, breadcrumb: { "@id": canonical + "#breadcrumbs" },
      },
      {
        "@type": "BreadcrumbList", "@id": canonical + "#breadcrumbs",
        itemListElement: crumbs.map(([name, href], index) => ({
          "@type": "ListItem", position: index + 1, name, item: origin + href,
        })),
      },
    ],
  };
  return (
    <Layout title={title} description={description}>
      <FloatingLogos />
      <Head>
        <meta name="robots" content="noindex,nofollow" />
        <meta name="referrer" content="no-referrer" />
        <meta property="og:image" content={preview} />
        <meta name="twitter:image" content={preview} />
        <meta property="og:image:alt" content={alt} />
        <meta name="twitter:image:alt" content={alt} />
        {image && <meta property="og:image:width" content="1200" />}
        {image && <meta property="og:image:height" content="630" />}
        <script type="application/ld+json">{JSON.stringify(graph).replace(/</g, "\\u003c")}</script>
      </Head>
      <main className={className} style={{ background: "transparent", position: "relative", zIndex: 3 }}>
        <nav aria-label="Breadcrumb">
          {crumbs.map(([name, href], index) => (
            <React.Fragment key={href}>
              {index > 0 && " / "}
              {href === path ? <span aria-current="page">{name}</span> : <Link to={href}>{name}</Link>}
            </React.Fragment>
          ))}
        </nav>
        {children}
      </main>
    </Layout>
  );
}
