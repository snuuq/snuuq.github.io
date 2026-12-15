export const siteConfig = {
  title: "Uncertainty Quantification Lab",
  shortTitle: "SNUUQ",
  headerLogo: "/images/logo.png",
  institution: "Department of Statistics, Seoul National University",
  description:
    "Uncertainty Quantification Lab develops statistically sound methods for quantifying uncertainty in complex mathematical models and modern machine learning systems.",
  intro:
    "We develop statistically principled and scientifically useful uncertainty quantification methods using Gaussian processes, deep neural networks, and modern Bayesian modeling for scientific applications.",
  emailMasked: "wonchang (at) snu (dot) ac (dot) kr",
  location: "Seoul National University, Seoul, Korea",
  interests: [
    "Uncertainty Quantification",
    "Machine Learning for Environmental Research",
    "Machine Learning for Biomedical Research",
    "Spatio-Temporal Modeling"
  ],
  heroStats: [
    { label: "Faculty", value: "1" },
    { label: "Graduate Students", value: "10" },
    { label: "Interns", value: "4" }
  ],
  nav: [
    { label: "Home", href: "/" },
    { label: "Research", href: "/research/" },
    { label: "Grants", href: "/grants/" },
    { label: "Publications", href: "/publications/" },
    { label: "Members", href: "/members/" },
    // Restore src/pages/news/_index.astro to index.astro before re-enabling this link.
    // { label: "News", href: "/news/" },
    { label: "Seminars", href: "/seminars/" },
    { label: "Gallery", href: "/gallery/" }
  ]
};

export const giscusConfig = {
  repo: "snuuq/seminar-discussion",
  repoId: "R_kgDORvchDQ",
  category: "Seminar Comments",
  categoryId: "DIC_kwDORvchDc4C5KvC",
  reactionsEnabled: "1",
  inputPosition: "top",
  theme: "light"
};
