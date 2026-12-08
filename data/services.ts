export type Service = {
  slug: string;
  title: string;
  summary: string;
  problem: string;
  solution: string;
  deliverables: string[];
  technologies: string[];
  benefits: string[];
};

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    summary: "Responsive websites and web apps with clean code and working integrations.",
    problem: "Your business needs a site or tool that loads fast, works on every screen and connects to the systems you already use.",
    solution: "I design and build responsive front ends and the Python or API back ends behind them, then connect third-party services.",
    deliverables: ["Responsive website or web app", "API integration", "Contact and lead capture forms", "Deployment and handover notes"],
    technologies: ["HTML", "CSS", "JavaScript", "React", "Python"],
    benefits: ["One codebase that works on phone and desktop", "Easy to update after launch", "Integrations that remove manual copying"],
  },
  {
    slug: "data-analytics",
    title: "Data Analytics",
    summary: "Dashboards and MIS reports that turn scattered data into decisions.",
    problem: "Your numbers live in many spreadsheets and nobody trusts the monthly report.",
    solution: "I clean and model the data, then build dashboards and reports that refresh from the source.",
    deliverables: ["Interactive Power BI dashboards", "Automated Excel MIS reports", "SQL queries and data models", "VBA tools for repeat tasks"],
    technologies: ["Advanced Excel", "Power BI", "DAX", "VBA", "SQL"],
    benefits: ["One consistent version of the numbers", "Less time spent preparing reports", "Clear views for owners and managers"],
  },
  {
    slug: "accounting-solutions",
    title: "Accounting Solutions",
    summary: "Tally Prime setup, GST and TDS compliance, reconciliation and reporting.",
    problem: "Month-end closes slowly, reconciliations do not match and compliance filings are stressful.",
    solution: "I set up and maintain your books in Tally Prime, reconcile accounts and prepare GST and TDS-ready reports.",
    deliverables: ["Tally Prime data entry and setup", "GST and TDS workings", "Bank and party reconciliations", "Financial reports"],
    technologies: ["Tally Prime", "GST", "TDS", "Excel"],
    benefits: ["Books that stay current", "Fewer compliance surprises", "Reports you can hand to your auditor"],
  },
  {
    slug: "business-automation",
    title: "Business Automation",
    summary: "Invoice processing, document management and PDF workflows that run without retyping.",
    problem: "Staff spend hours downloading attachments, renaming PDFs and keying the same data into another system.",
    solution: "I build tools that collect documents, read them, sort them and push clean data into your accounting or filing system.",
    deliverables: ["Invoice and document pipelines", "PDF merge, split and indexing tools", "Workflow automation scripts", "Audit trails for changes"],
    technologies: ["Python", "OCR", "PDF processing", "Tally XML", "Email integration"],
    benefits: ["Fewer manual steps and fewer typing errors", "Documents that are easy to find", "A record of who did what"],
  },
  {
    slug: "graphic-ui-ux-design",
    title: "Graphic & UI/UX Design",
    summary: "Interface design and brand graphics that are clear and consistent.",
    problem: "Your product or brand looks inconsistent and customers struggle to find what they need.",
    solution: "I design screens, flows and graphics in a shared system so every page and asset feels like one product.",
    deliverables: ["UI designs and prototypes", "Logos and brand graphics", "Social and print artwork", "Design files ready for development"],
    technologies: ["Figma", "Adobe XD", "Photoshop", "Illustrator", "CorelDRAW"],
    benefits: ["Easier navigation for users", "A consistent look across channels", "Designs developers can build from directly"],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    summary: "SEO and digital marketing that help the right customers find you.",
    problem: "You have a website, but customers searching for your service do not find it.",
    solution: "I improve your site's structure, content and metadata for search and set up simple marketing channels.",
    deliverables: ["SEO audit and fixes", "Keyword and content plan", "Metadata and structured data", "Marketing channel setup"],
    technologies: ["SEO", "Digital marketing"],
    benefits: ["Better visibility in search", "Traffic that matches what you sell", "Changes you can measure"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
