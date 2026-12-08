export type ProjectCategory = "Business Automation" | "AI" | "Web & UI";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  tagline: string;
  /** Accent colour used for the generated project visual. */
  color: string;
  problem: string;
  solution: string;
  features: string[];
  stack: string[];
  /** OWNER: add real screenshots to /public/projects/<slug>/ and list them here, e.g. "/projects/dsc-suite/1.png". */
  screenshots: { src: string; alt: string }[];
  /** OWNER: add only genuine URLs. Buttons render only when these are set. */
  demoUrl?: string;
  sourceUrl?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "dsc-suite",
    title: "DSC Suite",
    category: "Business Automation",
    tagline: "Document management with PDF merging, indexing, version control and DSC signing.",
    color: "#2F55F5",
    featured: true,
    problem: "Teams that handle many PDFs struggle to combine them, keep track of versions, sign them with a digital signature certificate and prove who changed what.",
    solution: "A document tool that merges and indexes PDFs, keeps versions, signs with a DSC and records an audit trail.",
    features: ["PDF merging", "Document indexing", "Version control", "DSC signing", "Audit trails"],
    stack: ["PDF processing", "Digital signatures"],
    screenshots: [
      { src: "/DSC/0.png", alt: "DSC Suite - Document Dashboard" },
      { src: "/DSC/2.png", alt: "DSC Suite - Work-Space" },
      { src: "/DSC/3.png", alt: "DSC Suite - Dark-Mode" },
    ],
  },
  {
    slug: "invoice-manager",
    title: "Invoice Manager",
    category: "Business Automation",
    tagline: "Collects invoices from email, reads them with OCR and exports to Tally XML.",
    color: "#E8458B",
    featured: true,
    problem: "Invoices arrive as email attachments and are retyped into accounting software by hand.",
    solution: "The tool collects attachments, reads them with OCR, classifies the documents, verifies challans and exports Tally-ready XML.",
    features: ["Email attachment collection", "OCR", "Document classification", "Challan verification", "Tally XML export"],
    stack: ["OCR", "Email integration", "Tally XML"],
    screenshots: [
      { src: "/INVM/4.png", alt: "Invoice Manager - Dashboard" },
      { src: "/INVM/1.png", alt: "Invoice Manager - Invoice List" },
      { src: "/INVM/2.png", alt: "Invoice Manager - Invoice Details" },
      { src: "/INVM/3.png", alt: "Invoice Manager - Invoice History" },


    ],
  },
  {
    slug: "yoga-ai",
    title: "Yoga AI",
    category: "AI",
    tagline: "Detects yoga poses in the browser using PoseNet.",
    color: "#C8F23D",
    featured: true,
    problem: "People practising yoga alone cannot tell whether their pose is right.",
    solution: "A React app that uses the camera and a pose-estimation model in the browser to detect the pose being held.",
    features: ["Real-time pose detection", "Runs in the browser", "React interface"],
    stack: ["TensorFlow.js", "PoseNet", "React"],
    screenshots: [],
  },
  {
    slug: "qr-code-generator",
    title: "QR Code Generator",
    category: "Web & UI",
    tagline: "A fast QR code generator with animated interface.",
    color: "#FFC93C",
    problem: "Creating a QR code should take seconds, not a visit to an ad-filled site.",
    solution: "A focused React app that generates QR codes through an API and animates the result with GSAP.",
    features: ["Instant QR generation", "API integration", "GSAP animations"],
    stack: ["React", "JavaScript", "GSAP", "API integration"],
    screenshots: [],
  },
  {
    slug: "crud-applications",
    title: "CRUD Applications",
    category: "Web & UI",
    tagline: "Create, read, update and delete apps for managing records.",
    color: "#F26A2E",
    problem: "Small teams track records in loose files that are hard to search and update.",
    solution: "Simple data-entry applications with lists, forms, editing and deletion.",
    features: ["Create, read, update, delete", "Forms with validation", "Searchable lists"],
    stack: ["JavaScript", "React"],
    screenshots: [],
  },
  {
    slug: "portfolio-websites",
    title: "Portfolio Websites",
    category: "Web & UI",
    tagline: "Responsive personal and business websites.",
    color: "#2F55F5",
    problem: "Individuals and small businesses need a clear online presence without a heavy platform.",
    solution: "Responsive, fast portfolio sites built with HTML, CSS and JavaScript.",
    features: ["Responsive layouts", "Clear structure", "Contact options"],
    stack: ["HTML", "CSS", "JavaScript"],
    screenshots: [],
  },
  {
    slug: "ecommerce-ui",
    title: "E-commerce UI",
    category: "Web & UI",
    tagline: "Storefront interface with product browsing and cart screens.",
    color: "#E8458B",
    problem: "Shoppers leave when browsing and checkout feel confusing.",
    solution: "A storefront interface designed around product discovery, product detail and cart flows.",
    features: ["Product listing", "Product detail", "Cart flow"],
    stack: ["React", "CSS"],
    screenshots: [],
  },
  {
    slug: "medicine-delivery-ui",
    title: "Medicine Delivery UI",
    category: "Web & UI",
    tagline: "Interface design for ordering medicines online.",
    color: "#C8F23D",
    problem: "Ordering medicine online needs to be simple and unambiguous.",
    solution: "A mobile-friendly interface for searching, ordering and tracking medicine deliveries.",
    features: ["Search", "Ordering flow", "Order tracking screens"],
    stack: ["Figma", "React"],
    screenshots: [],
  },
];

export const projectCategories: ("All" | ProjectCategory)[] = ["All", "Business Automation", "AI", "Web & UI"];
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
