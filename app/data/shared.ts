/** Language-neutral data: identity, contact channels, and technology names. */

export const profile = {
  name: "Nguyễn Nhựt Minh",
  nameEn: "Nguyen Nhut Minh",
  firstName: "Minh",
  lastName: "Nguyen Nhut",
  username: "NhutMinhIT",
  employer: "THACO Group",
  city: "Ho Chi Minh City",
  countryCode: "VN",
  email: "nhutminh.it19@gmail.com",
  phone: "+84369269410",
  phoneDisplay: "(+84) 369 269 410",
  yearsOfExperience: 5,
  url: "https://nhutminhit.io.vn",
  cv: "/CV_NguyenNhutMinh_SoftwareEngineer.pdf",
  /** Hero portrait; also the `image` in structured data, so it must be a real file in /public. */
  portrait: "/nguyennhutminh.jpg",
  socials: {
    github: "https://github.com/NhutMinhIT",
    linkedin: "https://www.linkedin.com/in/nhutminhit2001/",
    website: "https://nhutminhit.io.vn",
  },
} as const;

/**
 * Bump when the page content changes. Feeds sitemap <lastmod> and JSON-LD
 * dateModified; a build-time `new Date()` would look modified on every deploy.
 */
export const contentUpdatedAt = "2026-12-17";

/** Absolute URL for a site path, without a trailing slash on the root so it matches the canonical. */
export function absoluteUrl(path: string): string {
  return path === "/" ? profile.url : `${profile.url}${path}`;
}

export type SkillGroup = {
  category: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    category: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "Vue.js",
      "Nuxt.js",
      "React Native",
      "TypeScript",
      "Redux Toolkit",
      "Zustand",
      "React Query",
      "Tailwind CSS",
      "Material UI",
      "Ant Design",
      "Micro-Frontend",
    ],
  },
  {
    category: "Backend & APIs",
    items: ["Node.js", "NestJS", "FastAPI (Python)", "RESTful APIs", "Prisma", "MS SQL", "MySQL", "MongoDB"],
  },
  {
    category: "Cloud & DevOps",
    items: ["Docker", "Azure DevOps", "Nginx", "VPS", "Git", "RabbitMQ"],
  },
  {
    category: "AI",
    items: ["Document AI", "Vertex AI", "Prompt Design", "Gemini Model", "Dify.ai", "n8n Automation"],
  },
];

/**
 * The mark drawn in a tool's chip: a file in /public/icons and its shape class from the kit's icon.css
 * (land: wide marks, tall: narrow ones, wide: wordmarks, ink: black marks). Tools without a mark get none.
 */
export const toolIcons: Record<string, { file: string; shape?: "land" | "tall" | "wide" | "ink" }> = {
  "React.js": { file: "react" },
  "React Native": { file: "react" },
  "Next.js": { file: "nextjs" },
  "Vue.js": { file: "vue" },
  "Nuxt.js": { file: "nuxt", shape: "land" },
  TypeScript: { file: "typescript" },
  "Redux Toolkit": { file: "redux" },
  "React Query": { file: "react-query-icon" },
  "Tailwind CSS": { file: "tailwindcss", shape: "land" },
  "Material UI": { file: "material-ui" },
  "Ant Design": { file: "ant-design" },
  "Node.js": { file: "nodejs" },
  NestJS: { file: "nestjs" },
  "FastAPI (Python)": { file: "fastapi" },
  Python: { file: "python" },
  Prisma: { file: "prisma", shape: "ink" },
  MySQL: { file: "mysql" },
  MongoDB: { file: "mongodb", shape: "tall" },
  Docker: { file: "docker", shape: "land" },
  "Azure DevOps": { file: "azure" },
  Nginx: { file: "nginx" },
  Git: { file: "git" },
  RabbitMQ: { file: "rabbitmq" },
  "Document AI": { file: "google-cloud" },
  "Vertex AI": { file: "google-cloud" },
  "Gemini Model": { file: "gemini" },
  "Dify.ai": { file: "dify", shape: "wide" },
  "n8n Automation": { file: "n8n", shape: "wide" },
};

/** The research paper, as the author cites it. */
export const publication = {
  title:
    "MF-SR-OCR: End-to-End Joint Multi-Frame Super-Resolution and Recognition for Low-Resolution License Plate",
  citation:
    'N. M. Nguyen and V.-T.-D. Huynh, "MF-SR-OCR: End-to-End Joint Multi-Frame Super-Resolution and Recognition for Low-Resolution License Plate," FPT International Conference on Intelligent Systems & Advanced Technologies (FISAT 2026), Ho Chi Minh City, Vietnam, 2026.',
  /**
   * The paper's link. Empty until it is published: the "Read the paper" link only appears once this is set.
   */
  url: "",
} as const;

/** FSB's article on the Golden Key Student title, Summer 2026. */
export const goldenKeyArticle =
  "https://fsb.edu.vn/tu-no-luc-den-thanh-tuu-fsb-vinh-danh-hoc-vien-xuat-sac-ky-summer-2026.html";

export type Certification = {
  name: string;
  issuer: string;
  year: string;
};

/** Not rendered on the page — kept for the JSON-LD `hasCredential` structured data. */
export const certifications: Certification[] = [
  { name: "Automate Data Capture at Scale with Document AI", issuer: "Google Cloud", year: "2025" },
  { name: "Build Custom Processors with Document AI", issuer: "Google Cloud", year: "2025" },
  { name: "Prompt Design in Vertex AI", issuer: "Google Cloud", year: "2025" },
  { name: "Enhance Gemini Model Capabilities", issuer: "Google Cloud", year: "2025" },
  { name: "Google Project Management", issuer: "Coursera", year: "2024" },
  { name: "Software Development Lifecycle", issuer: "Coursera", year: "2024" },
  { name: "User Experience Research and Design", issuer: "Coursera", year: "2024" },
  { name: "Academic English: Writing", issuer: "Coursera", year: "2024" },
];
