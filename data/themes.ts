/** Colour themes for the pendulum hero. Index 0 is the overall pitch; the rest map to services. */
export type HeroTheme = {
  id: string;
  label: string;
  lines: string[];
  sub: string;
  bg: string;
  fg: string;
  serviceSlug?: string;
};

export const heroThemes: HeroTheme[] = [
  { id: "all", label: "Digital solutions", lines: ["Need a smarter", "digital solution", "for your business?"], sub: "Websites, data, accounts and automation from one specialist.", bg: "#2F55F5", fg: "#FFFFFF" },
  { id: "web", label: "Web Development", lines: ["Need a website", "that works?"], sub: "Fast, responsive sites and web apps built with React and Python.", bg: "#F26A2E", fg: "#2A0F05", serviceSlug: "web-development" },
  { id: "data", label: "Data Analytics", lines: ["Drowning in", "spreadsheets?"], sub: "Power BI, Excel and SQL dashboards you can trust.", bg: "#FFC93C", fg: "#1F1700", serviceSlug: "data-analytics" },
  { id: "accounts", label: "Accounting Solutions", lines: ["Books not", "reconciling?"], sub: "Tally Prime, GST, TDS and clean financial reports.", bg: "#EADFCE", fg: "#2B1A10", serviceSlug: "accounting-solutions" },
  { id: "automation", label: "Business Automation", lines: ["Still retyping", "invoices?"], sub: "Collect, read and file documents automatically.", bg: "#E8458B", fg: "#3A0620", serviceSlug: "business-automation" },
  { id: "design", label: "Graphic & UI/UX Design", lines: ["Is your product", "hard to use?"], sub: "Clear interfaces and consistent brand graphics.", bg: "#C8F23D", fg: "#10210A", serviceSlug: "graphic-ui-ux-design" },
  { id: "marketing", label: "Digital Marketing", lines: ["Can customers", "find you?"], sub: "SEO and marketing that reach the right people.", bg: "#7FD6FF", fg: "#06202E", serviceSlug: "digital-marketing" },
];
