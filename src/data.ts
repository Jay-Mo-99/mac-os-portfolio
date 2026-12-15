// 프로젝트 내용. 새 프로젝트는 여기에 추가하면 됨.
import signImg from "./assets/sign.webp";

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  icon: string; // 이모지 또는 이미지 (import한 경로)
  stack: string[];
  problem: string[];
  cause?: string[];
  diagram?: string; // public 폴더 기준 경로
  solution: string[];
  result: string[];
  note?: string;
  links?: { label: string; url: string }[];
};

export type Board = { left: string; top: string; width: string; height: string; text: string };

export type Folder = {
  id: string;
  label: string;
  icon: string;
  board?: Board; // 아이콘 위 전광판 위치 (hover하면 켜짐)
  projects: Project[];
};

export const folders: Folder[] = [
  {
    id: "st-timothy",
    label: "St. Timothy",
    icon: signImg,
    board: { left: "24.5%", top: "52%", width: "47%", height: "19%", text: "Dev & Design & Contents" },
    projects: [
      {
        id: "redesign",
        title: "Website Redesign",
        subtitle: "Figma wireframes → responsive WordPress pages, 87% engagement",
        icon: "🎨",
        stack: ["Figma", "WordPress", "Elementor", "Rank Math", "Google Site Kit"],
        problem: [
          "The church site was hard to navigate on mobile and ranked on page 2 of Google.",
          "Office staff needed to keep 30+ programs and events up to date without breaking layouts.",
        ],
        solution: [
          "Redesigned responsive pages in WordPress Elementor from my Figma wireframes, keeping the brand visually consistent.",
          "Turned the Get Involved page into a filterable gallery with taxonomies and PHP hooks.",
          "Optimized SEO with Rank Math and tracked results in Google Site Kit (GA4, Search Console).",
          "Produced 45+ videos and graphics (highlight clips, shorts, thumbnails, posters) for YouTube and the site.",
        ],
        result: [
          "Google search clicks +67%",
          "Average ranking moved from page 2 to page 1",
          "Get Involved page engagement 87%",
          "11K+ video views, 32K+ thumbnail impressions",
        ],
        links: [{ label: "Live site", url: "https://sttimothy.ca/" }],
      },
      {
        id: "email-to-wp",
        title: "Email to WP",
        subtitle: "Cutting 15–20 hours of manual posting to under 1 hour",
        icon: "✉️",
        stack: ["Google Apps Script", "Gemini API", "WordPress REST API", "Gmail"],
        diagram: "/diagrams/email-to-wp.svg",
        problem: [
          "Built a Get Involved page listing every church program and event, each a post with fixed ACF fields and taxonomies.",
          "About 30 programs and events are updated every season.",
          "Writing and publishing each post by hand took about 15–20 hours.",
        ],
        solution: [
          "A dedicated address on the church account receives the seasonal guide. Apps Script watches it for attachments.",
          "Apps Script sends the file to Gemini, which writes each post in the required format and flags programs already on the site.",
          "New posts are saved as drafts through the WordPress REST API.",
          "A report email lists new drafts, duplicates and skipped items.",
          "Drafts instead of auto-publish, so a human reviews content and SEO keywords before anything goes live.",
        ],
        result: [
          "Seasonal posting went from 15–20 hours to under 1 hour including review.",
          "20–30 items from a 16–20 page guide are sorted in seconds.",
          "Get Involved page views +335%, while the whole site grew 75% in the same period.",
          "Get Involved engagement rate 87% (home page 68%).",
        ],
        note: "Next: turn published posts into Instagram carousels automatically.",
        links: [
          { label: "Demo video", url: "https://drive.google.com/file/d/1M1Y05k6PrT6kwQNAEflDFVN7gBoM870_/view?usp=drive_link" },
          { label: "GitHub", url: "https://github.com/Jay-Mo-99/email-to-wp" },
        ],
      },
      {
        id: "performance",
        title: "Performance Optimization",
        subtitle: "LCP 13.6s → 3.3s on a live WordPress site",
        icon: "⏱️",
        stack: ["WordPress", "WP Super Cache", "Autoptimize", "Converter for Media", "PageSpeed Insights"],
        problem: [
          "Real visitors said they had to wait 4–5 seconds before the site opened.",
          "Server response took 2.7s (regular visitor, before caching, tested in Chrome).",
          "PageSpeed: Performance 58, First Contentful Paint 4.2s, Largest Contentful Paint 13.6s.",
        ],
        cause: [
          "Server response 2.7s: every request ran PHP and database queries to build the HTML from scratch.",
          "FCP 4.2s: the browser does not paint until CSS is loaded, and the theme CSS was 434 KB, so visitors saw a blank screen.",
          "LCP 13.6s: the hero photo was a CSS background, and images were served far larger than shown (a 1167px photo displayed at 249px).",
        ],
        solution: [
          "Server response → page cache. The HTML is saved once and served directly, skipping PHP and the database (WP Super Cache).",
          "First paint → removed render-blocking CSS. Only the CSS needed for the first screen is inlined, the rest loads after paint (Autoptimize).",
          "Hero image → moved from CSS background to an img tag so it paints without waiting for CSS, added a 49 KB portrait version for phones with preload, and converted every image to WebP (58% smaller).",
          "Blocking time → removed an animation library (GSAP) that loaded on every page but was never used.",
          "Rolled back: deferring JS made the page paint sooner, but the deferred scripts ran all at once and TBT rose from 110ms to 480ms, so I measured it and reverted.",
        ],
        result: [
          "Server response 2.7s → 0.27s",
          "FCP 4.2s → 1.3s",
          "LCP 13.6s → 3.3s",
          "Image size −58%",
          "Desktop score 98–100",
        ],
      },
    ],
  },
  {
    id: "fridge-master",
    label: "Fridge Master",
    icon: "🧊",
    projects: [
      {
        id: "fridge-master",
        title: "Fridge Master",
        subtitle: "Food management app with expiry tracking and AI recipes",
        icon: "🧊",
        stack: ["Figma", "React", "JavaScript", "react-three-fiber"],
        problem: [
          "Food gets forgotten in the fridge and expires before anyone uses it.",
          "Personal project with a 2-member team, Jul 2024 to Jan 2025.",
        ],
        solution: [
          "Led the team and designed the UI mock-ups and visual guidelines in Figma for a consistent, friendly interface.",
          "Built the frontend with React and JavaScript, with interactive 3D visuals using react-three-fiber.",
          "Added expiry tracking and AI recipe suggestions based on what is in the fridge.",
        ],
        result: [
          "Deployed to a live domain, responsive across devices",
          "Full design system and screens in Figma",
        ],
        links: [
          { label: "Figma design", url: "https://www.figma.com/design/8weGJeWZjXq5FLtLNyrAtg/Fridge-Master?node-id=16-2&t=e0TXcjWZU62h0ri1-1" },
          { label: "Demo video", url: "https://drive.google.com/file/d/1MrcNwsWpqIwxX7r-X5V95hUX8SlxLEKy/view?usp=sharing" },
          { label: "GitHub", url: "https://github.com/eunyoungKim0728/FridgeMaster" },
        ],
      },
    ],
  },
  {
    id: "dental",
    label: "Dental Case Study",
    icon: "🦷",
    projects: [
      {
        id: "dental",
        title: "Dr. Charles Dental Clinic",
        subtitle: "Landing page case study that reached a final interview round",
        icon: "🦷",
        stack: ["Duda", "Web Design", "Copywriting"],
        problem: [
          "Design a landing page for a dental clinic as part of a Digital Marketing hiring process (Sep 2025).",
        ],
        solution: [
          "Built the hero section, services grid, testimonials and About Us with brand-consistent visuals and clear CTAs.",
          "Refined layout, typography and colour palette based on interviewer feedback.",
          "Rebuilt the contact form for better usability.",
        ],
        result: ["Reached the final round"],
        links: [
          { label: "Live demo", url: "https://preview.duda.co/preview/ffaee2e6?t=1789261204565&preview_membership_auth=risV1G0GN%2BXENwv7be3XjM0sfsQd5uYv&device=all" },
        ],
      },
    ],
  },
];

export const profile = {
  name: "Jay Mo",
  role: "Web Designer & Frontend Developer",
  location: "Toronto, Canada",
  github: "https://github.com/Jay-Mo-99",
  email: "jay.mo.dev@gmail.com",
  linkedin: "https://www.linkedin.com/in/jay-mo/",
  resume: "/Jay-Mo-Web-Designer-Resume.pdf",
  about: [
    "Web designer who builds websites people actually use.",
    "I design in Figma and build in WordPress and React. At the Church of St. Timothy in Toronto I redesign the site, run its SEO, produce video and graphics, and automate the boring parts.",
  ],
  stack: ["Figma", "WordPress (Elementor)", "HTML", "CSS", "JavaScript", "React", "GSAP", "Canva", "Google Site Kit"],
};
