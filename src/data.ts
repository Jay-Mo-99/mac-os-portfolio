// 프로젝트 내용. 새 프로젝트는 여기에 추가하면 됨.
import signImg from "./assets/sign.webp";

export type Project = {
  id: string;
  title: string; // 폴더 안 파일 이름 + 창 제목
  heading?: string; // 본문 맨 위 제목 (없으면 title)
  subtitle: string; // 폴더 안 설명. meta가 없으면 본문 제목 아래에도 표시
  meta?: (string | Link)[]; // 본문 제목 아래 줄. " · "로 이어서 표시 (Link는 새 탭)
  xrefs?: Record<string, string>; // 본문 속 글자 → 그 프로젝트 창 열기 (예: "Email to WP": "email-to-wp")
  icon: string; // 이모지 또는 이미지 (import한 경로)
  stack: string[]; // 비어 있으면 칩 줄을 안 보여줌
  problem: Content;
  cause?: Content;
  diagram?: string; // public 폴더 기준 경로. 항상 본문 맨 위(Problem 앞)에 표시
  diagramAlt?: string; // 다이어그램 alt 텍스트 (없으면 "제목 diagram")
  problemImages?: Shot[]; // Problem 소제목 바로 아래, 목록 위에 표시
  solutionImages?: Shot[]; // Solution 소제목 바로 아래, 목록 위에 표시
  resultImages?: Shot[]; // Result 소제목 바로 아래, 목록 위에 표시
  solution: Content;
  result: Content;
  improvement?: Content; // Result 다음 "Improvement" 섹션
  note?: string;
  links?: { label: string; url: string }[];
};

// 번호 항목: "label → title" 줄 + 하위 항목 + "→ outcome" 결론 줄 (title, points, outcome은 선택)
// images는 하위 항목 바로 아래에 표시
export type Step = { label: string; title?: string; points?: string[]; images?: Figure[]; outcome?: string };

// Notion 문서 형식의 목록. numbered면 1, 2, 3 / sub가 "letter"면 하위 항목이 a, b, c (아니면 불릿)
// bold면 title 없는 항목 이름도 굵게
export type ItemGroup = { numbered?: boolean; sub?: "letter"; bold?: boolean; items: (string | Step)[] };

// string[]은 일반 불릿, ItemGroup은 위 형식대로 표시
export type Content = string[] | ItemGroup;

export type Shot = { src: string; alt: string }; // public 폴더 기준 경로

// 본문 중간 이미지. width 기본 100%, 100%보다 작으면 가운데 정렬
export type Figure = Shot & { width?: string; caption?: string };

export type Link = { label: string; url: string };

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
        heading: "St. Timothy Website Redesign",
        subtitle: "Visitors grew from 283 to 921 (3.3x)",
        meta: [
          "WordPress (Elementor) site redesign and rebuild",
          "2026",
          { label: "Live site", url: "https://sttimothy.ca" },
        ],
        xrefs: { "Email to WP": "email-to-wp" },
        icon: "🎨",
        stack: ["WordPress", "Elementor", "ACF", "Figma", "Relume", "Rank Math", "Google Site Kit"],
        diagram: "/screenshots/program-info-system.png",
        diagramAlt:
          "Diagram: 1. Program information from a notice board, word of mouth, paper flyers, and scattered web pages is collected in one place, Get Involved, which uses one post format built with ACF. 2. Programs are sorted into 4 categories: Learning, Community, Volunteering, and Children. 3. The seasonal guide (Fall, Winter) is emailed to Email to WP (AI automation). 4. Email to WP creates post drafts in Get Involved.",
        solutionImages: [
          {
            src: "/screenshots/before-after-desktop.png",
            alt: "Homepage before and after on desktop. Before: an altar photo with a dark caption box and no buttons. After: the church building at dusk with \"You belong here at St. Timothy's\", service times, and Visit and Get Involved buttons.",
          },
        ],
        problem: {
          numbered: true,
          bold: true,
          items: [
            {
              label: "No call to action on the landing page",
              points: ["Visitors weren't guided to key actions, like attending a service or joining an event"],
            },
            {
              label: "Scattered program information",
              points: ["Shared through a notice board, flyers, word of mouth, and separate web pages"],
            },
            {
              label: "No consistent design",
              points: [
                "10 different header designs across the site",
                "Colors, fonts, and other design elements varied from page to page",
              ],
            },
          ],
        },
        solution: {
          numbered: true,
          bold: true,
          items: [
            {
              label: "Added CTAs and rebuilt the landing page",
              points: [
                "Put Visit and Get Involved buttons on the first screen",
                "Kept only key information: services, events, YouTube, donations, and Q&A",
              ],
            },
            {
              label: "Brought every program into Get Involved",
              points: [
                "Sorted programs into Learning, Community, Volunteering, and Children, with one post format built in ACF",
                "Built Email to WP to turn seasonal guides into post drafts",
              ],
            },
            {
              label: "Unified the design around the new logo",
              points: [
                "Cut 10 header designs to 2",
                "Set one color and font system, and raised body text contrast from 4.2:1 to 7:1 for easier reading",
              ],
              images: [
                {
                  src: "/screenshots/wireframe-preview.png",
                  alt: "Grayscale homepage wireframe for desktop and mobile: \"You belong here at St. Timothy's\" hero with service times and Visit and Get Involved buttons, followed by a \"What's happening\" section listing weekly services.",
                  width: "65%",
                  caption: "Early wireframe, generated with Relume, then adapted and built in WordPress.",
                },
              ],
            },
          ],
        },
        result: {
          numbered: true,
          bold: true,
          items: [
            {
              label: "Visitors grew from 283 to 921 (3.3x)",
              points: [
                "Google Search clicks more than doubled, from 135 to 296",
                "Driven by the redesign, SEO, and new content together",
              ],
            },
            {
              label: "86% engagement rate on Get Involved",
              points: ["Higher than the homepage (64%), and a brand new page that reached the top 5"],
            },
            {
              label: "8 of the 10 most viewed pages were ones I built or redesigned",
              points: ["Including the homepage, worship, Get Involved, and event pages"],
            },
          ],
        },
        note: "Source: Google Site Kit, Jul vs. Dec 2026 (28-day periods). Engagement and page rankings as of Dec 2026.",
      },
      {
        id: "email-to-wp",
        title: "Email to WP",
        subtitle: "Cutting 15–20 hours of manual posting to under 1 hour",
        icon: "✉️",
        stack: ["Google Apps Script", "Gemini API", "WordPress REST API", "Gmail"],
        diagram: "/diagrams/email-to-wp.svg",
        problem: {
          items: [
            {
              label: "Built a Get Involved page that lists all church programs and events",
              points: [
                "Each program/event is a post with a fixed format using ACF fields and taxonomies",
                "Content follows Rank Math SEO guidelines",
              ],
            },
            "About 30 programs and events are updated every season",
            "Writing and publishing each post manually took about 15–20 hours",
          ],
        },
        solution: {
          numbered: true,
          items: [
            "Set up a dedicated automation address (+post) on the church's official account. Apps Script watches that address for Gmail file attachments",
            "An Apps Script function calls the Gemini API to write the content in the post format defined in the prompt. Existing post titles are sent along so programs already on the site are flagged as duplicates",
            "New posts are saved as drafts through the WordPress REST API",
            "A report email summarizes the results (new draft links, existing, skipped) and is organized with a Gmail label",
            "Drafts instead of auto-publish for a human-in-the-loop process. The content is AI-generated, so I review it and refine SEO keywords before publishing",
          ],
        },
        result: {
          numbered: true,
          sub: "letter",
          items: [
            {
              label: "Automation",
              points: [
                "Changed seasonal post work from fully manual to auto-generated drafts plus review, cutting 15–20 hours to under 1 hour including review",
                "Classifies 20–30 items from a 16–20 page seasonal guide in seconds (new draft, existing, skipped)",
              ],
            },
            {
              label: "Traffic",
              points: [
                "Get Involved page views +335%, compared to +75% for the whole site in the same period (pages I didn't touch grew only 2–7%)",
                "Get Involved engagement rate 87% (home page 68%), meaning most visitors stayed on the page or interacted with it",
              ],
            },
          ],
        },
        improvement: {
          numbered: true,
          items: [
            "Automatically turn published posts into Instagram carousel posts, so one website update also reaches social media",
          ],
        },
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
        diagram: "/diagrams/performance-optimization.svg",
        diagramAlt:
          "Page cache flow: the browser requests the homepage, WordPress checks WP Super Cache for cached HTML, returns the cached page if available, and only generates HTML with PHP and database queries on a cache miss.",
        problem: [
          "Real visitors said they had to wait 4–5 seconds before the site opened.",
          "Server response took 2.7s (regular visitor, before caching, tested in Chrome).",
          "PageSpeed: Performance 58, First Contentful Paint 4.2s, Largest Contentful Paint 13.6s.",
        ],
        problemImages: [
          {
            src: "/screenshots/performance-1.png",
            alt: "PageSpeed Insights mobile report before optimization: Performance 58, First Contentful Paint 4.2 s, Largest Contentful Paint 13.6 s.",
          },
        ],
        cause: {
          numbered: true,
          sub: "letter",
          items: [
            {
              label: "Root cause",
              title: "the theme and Elementor templates loaded CSS and JS for unused features on every page.",
            },
            {
              label: "Server response 2.7s",
              points: ["Every request ran PHP and database queries to build the HTML from scratch."],
            },
            {
              label: "First Contentful Paint 4.2s",
              points: [
                "The browser does not paint until CSS is loaded.",
                "The theme CSS was 434 KB, so visitors saw a blank screen.",
              ],
            },
            {
              label: "Largest Contentful Paint 13.6s",
              points: [
                "The hero photo was a CSS background.",
                "Images were served far larger than shown (a 1167px photo displayed at 249px).",
              ],
              outcome: "As a result, the hero photo, the largest element on screen, took 13.6s to finish painting.",
            },
          ],
        },
        solution: {
          numbered: true,
          items: [
            {
              label: "Server response",
              title: "page cache",
              points: ["The HTML is saved once and served directly, skipping PHP and the database (WP Super Cache)."],
            },
            {
              label: "FCP (first paint)",
              title: "removed render-blocking CSS",
              points: ["Only the CSS needed for the first screen is inlined, the rest loads after paint (Autoptimize)."],
            },
            {
              label: "LCP (hero image)",
              title: "load the photo fast and paint it right away",
              points: [
                "Moved the hero from a CSS background to an img tag so it paints without waiting for CSS.",
                "Added a 49 KB portrait version for phones, with preload so it downloads from the start.",
                "Converted every image to WebP (58% smaller, Converter for Media).",
              ],
            },
            {
              label: "TBT (blocking time)",
              title: "removed unused JS",
              points: ["Removed an animation library (GSAP) that loaded on every page but was never used."],
            },
            {
              label: "Rolled back",
              title: "deferring JS",
              points: [
                "Deferring JS made the page paint sooner, but the deferred scripts ran all at once and TBT rose from 110ms to 480ms, so I measured it and reverted.",
              ],
            },
          ],
        },
        result: [
          "Server response 2.7s → 0.27s",
          "FCP 4.2s → 1.3s",
          "LCP 13.6s → 3.3s",
          "Image size −58%",
          "Desktop score 98–100",
        ],
        resultImages: [
          {
            src: "/screenshots/performance-2.png",
            alt: "PageSpeed Insights mobile report after optimization: Performance 94.",
          },
          {
            src: "/screenshots/performance-3.png",
            alt: "PageSpeed Insights desktop report after optimization: Performance 99, First Contentful Paint 0.4 s, Largest Contentful Paint 0.4 s.",
          },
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
  role: "Designer & Developer",
  location: "Toronto, Canada",
  github: "https://github.com/Jay-Mo-99",
  email: "jay.mo.dev@gmail.com",
  linkedin: "https://www.linkedin.com/in/jay-mo/",
  resume: "/Jay-Mo-Web-Designer-Resume.pdf",
  about: [
    "I design and build what people actually use — from the Figma file to the shipped code.",
    "At the Church of St. Timothy in Toronto I redesigned the website (visitors 3.3x), cut its load time from 13.6s to 3.3s, and wrote an automation with Google Apps Script and the Gemini API that turns 15–20 hours of manual posting into under one. I also build React apps like Fridge Master.",
  ],
  stack: [
    { group: "Design", items: ["Figma", "Canva"] },
    { group: "Build", items: ["React", "JavaScript", "HTML", "CSS", "GSAP", "WordPress"] },
    { group: "Automate", items: ["Google Apps Script", "Gemini API", "REST APIs"] },
  ],
};
