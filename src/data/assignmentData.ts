import { AssignmentData } from '@/types';
import {
  FaBuilding,
  FaReact,
  FaServer,
  FaRocket,
  FaTools,
  FaShieldAlt,
  FaBullseye,
  FaLightbulb,
  FaSyncAlt,
  FaGlobe,
  FaLock,
  FaKey,
  FaBolt,
  FaExclamationTriangle,
} from "react-icons/fa";

import { MdSecurity } from "react-icons/md";

export const assignmentData: AssignmentData = {
  title: "Full Stack Developer",
  subtitle: "React + Node.js — Theory Assignment",
  sections: [
    {
      id: 1,
      title: "Website Development Process",
      icon: FaBuilding,
      color: "blue",
      questions: [
        {
          id: 1,
          question: "What is the Lifecycle of Developing a Website?",
          blocks: [
            {
              type: "para",
              text: "Think of building a website like constructing a house. You do not just start putting bricks together — you plan first, then design, then build, then check for problems, and finally hand over the keys. A website follows the exact same logic.",
            },
            { type: "heading3", text: "Stage 1: Requirement Gathering" },
            {
              type: "para",
              text: "Before writing a single line of code, we ask: What does this website need to do? Who will use it? What problems should it solve?",
            },
            {
              type: "bullet",
              text: "E-commerce store: needs product pages, shopping cart, and payment",
            },
            {
              type: "bullet",
              text: "Social media app: needs posts, likes, comments, and friend requests",
            },
            {
              type: "bullet",
              text: "SaaS dashboard: needs charts, reports, user accounts, and subscriptions",
            },
            { type: "heading3", text: "Stage 2: Planning & Architecture" },
            {
              type: "para",
              text: "We choose the technology stack (React, Node.js, MongoDB) and draw out how all parts of the system will connect and communicate.",
            },
            { type: "heading3", text: "Stage 3: UI/UX Design" },
            {
              type: "para",
              text: "Designers create wireframes — rough sketches of each screen. They decide where buttons go, how pages flow, and how the site looks on mobile. Good design means users find what they need quickly.",
            },
            { type: "heading3", text: "Stage 4: Development" },
            {
              type: "para",
              text: "Frontend developers build the visual parts users see. Backend developers build the behind-the-scenes logic — how data is saved, fetched, and processed.",
            },
            { type: "heading3", text: "Stage 5: Testing" },
            {
              type: "para",
              text: "We test everything carefully. Does each feature work? Does the site crash under heavy traffic? Are there security holes? Better to find problems now than after launch.",
            },
            { type: "heading3", text: "Stage 6: Deployment" },
            {
              type: "para",
              text: "The website is uploaded to a server so the world can access it. Domain names are connected, SSL certificates are installed, and the site is made public.",
            },
            { type: "heading3", text: "Stage 7: Maintenance" },
            {
              type: "para",
              text: "A live website is never fully done. We monitor it for errors, release updates, fix bugs, and add new features based on user feedback.",
            },
            {
              type: "tip",
              icon: "💡",
              text: "Analogy: Building a website is like opening a restaurant. Requirement gathering = deciding the menu. Planning = designing the kitchen. Development = cooking. Testing = tasting before serving. Deployment = opening day. Maintenance = daily operations forever.",
            },
          ],
        },
        {
          id: 2,
          question: "Structure of a Full-Stack Project (React + Node.js)",
          blocks: [
            {
              type: "para",
              text: "A full-stack project has two main parts: the Frontend (what users see) and the Backend (the engine behind the scenes). Here is how the folders are organized:",
            },
            {
              type: "table",
              headers: ["Folder / Part", "What It Does"],
              rows: [
                [
                  "frontend/components/",
                  "Reusable UI pieces like buttons, cards, and navbars",
                ],
                [
                  "frontend/pages/",
                  "Full screens like Home, Login, and Dashboard",
                ],
                [
                  "frontend/services/",
                  "Code that communicates with the backend API",
                ],
                [
                  "frontend/hooks/",
                  "Custom logic that can be reused across components",
                ],
                [
                  "backend/routes/",
                  "Defines API URLs like /api/login and /api/products",
                ],
                [
                  "backend/controllers/",
                  "Business logic — what happens when a URL is called",
                ],
                [
                  "backend/middleware/",
                  "Checks that run before processing, like auth and logging",
                ],
                ["backend/models/", "Database structure definitions"],
              ],
            },
            {
              type: "heading3",
              text: "How Data Flows Through the Application",
            },
            {
              type: "table",
              headers: ["Step", "What Happens"],
              rows: [
                [
                  "1. User Action",
                  "User clicks a button or submits a form in React",
                ],
                [
                  "2. API Request",
                  "React sends a request to the Node.js backend",
                ],
                [
                  "3. Backend Logic",
                  "Node.js processes the request and validates data",
                ],
                [
                  "4. Database",
                  "Node.js reads or writes to MongoDB or PostgreSQL",
                ],
                [
                  "5. Response",
                  "Backend sends data back to React which displays it",
                ],
              ],
            },
          ],
        },
      ],
    },
    {
      id: 2,
      title: "Frontend (React)",
      icon: FaReact,
      color: "cyan",
      questions: [
        {
          id: 3,
          question: "How Does React Work?",
          blocks: [
            {
              type: "para",
              text: "React is a JavaScript library made by Facebook for building user interfaces. It makes complex websites easier to build by breaking them into small, manageable pieces called components — like LEGO blocks you assemble to build a full page.",
            },
            {
              type: "heading3",
              text: "The Virtual DOM: React's Secret Weapon",
            },
            {
              type: "para",
              text: "Normally, when something changes on a webpage, the browser redraws the entire page — which is slow. React is smarter. It maintains a virtual copy of the page in memory, compares changes, and updates only the tiny part that actually changed.",
            },
            {
              type: "tip",
              icon: "🔄",
              text: "Analogy: Instead of reprinting the entire newspaper when one article changes, React only replaces that one article. Much faster and smoother for the user.",
            },
            {
              type: "heading3",
              text: "Component Lifecycle: Birth, Life, and Death",
            },
            {
              type: "bullet",
              text: "Mounting: The component appears on screen for the first time",
            },
            {
              type: "bullet",
              text: "Updating: The component re-renders when data changes",
            },
            {
              type: "bullet",
              text: "Unmounting: The component disappears and cleanup happens here",
            },
            { type: "heading3", text: "React Hooks: Making Functions Smarter" },
            {
              type: "table",
              headers: ["Hook", "What It Does in Simple Terms"],
              rows: [
                ["useState", "Remembers values like a counter or form input"],
                [
                  "useEffect",
                  "Runs code at specific moments — e.g. fetch data on page load",
                ],
                [
                  "useContext",
                  "Shares data across many components without passing it one by one",
                ],
                [
                  "useCallback",
                  "Prevents functions from being recreated unnecessarily",
                ],
                [
                  "useMemo",
                  "Caches expensive calculations so they do not repeat on every render",
                ],
              ],
            },
          ],
        },
        {
          id: 4,
          question: "Performance Optimization in React",
          blocks: [
            {
              type: "para",
              text: "A fast website keeps users happy. A slow one drives them away. Studies show users leave websites that take more than 3 seconds to load. Here is how we keep React apps blazing fast:",
            },
            {
              type: "bullet",
              text: "Lazy Loading: Do not load all pages at once. Load them only when the user navigates there — like a restaurant that only prepares your dish after you order it.",
            },
            {
              type: "bullet",
              text: "Code Splitting: Break the JavaScript bundle into smaller chunks. The browser loads only what it needs right now.",
            },
            {
              type: "bullet",
              text: "React.memo: If a component's data has not changed, skip re-rendering it. Save the computing work.",
            },
            {
              type: "bullet",
              text: "Image Optimization: Compress images, use modern formats like WebP, and load images only when they scroll into view.",
            },
            {
              type: "bullet",
              text: "CDN (Content Delivery Network): Serve static files from servers closest to the user. A visitor in Mumbai gets files from a nearby server, not one across the world.",
            },
            {
              type: "bullet",
              text: "Cloudflare CDN: Acts as both a CDN and performance booster. It caches content on 300+ city servers globally, auto-minifies CSS/JS/HTML, and converts images to WebP automatically.",
            },
            {
              type: "tip",
              icon: "🌐",
              text: "CDN Analogy: Imagine your website files are books in one main library. Without CDN, everyone travels to that one library. With Cloudflare CDN, copies are placed in local libraries in every major city worldwide — users get what they need instantly.",
            },
          ],
        },
        {
          id: 5,
          question: "Handling Forms, API Errors & Loading States",
          blocks: [
            {
              type: "para",
              text: "Every real-world web app deals with three important states when communicating with a backend server:",
            },
            {
              type: "table",
              headers: ["State", "What the User Sees", "Example"],
              rows: [
                [
                  "Loading",
                  "A spinner or skeleton screen while waiting",
                  "Fetching product list from server",
                ],
                [
                  "Success",
                  "The actual data or a confirmation message",
                  '"Your order has been placed!"',
                ],
                [
                  "Error",
                  "A clear, friendly error message",
                  '"Invalid email or password. Try again."',
                ],
              ],
            },
            {
              type: "para",
              text: "Form validation checks user input before sending it to the backend — ensuring the email has an @ sign, password is at least 8 characters, and required fields are not empty. This catches mistakes early and reduces unnecessary API calls.",
            },
          ],
        },
      ],
    },
    {
      id: 3,
      title: "Backend (Node.js)",
      icon: FaServer,
      color: "green",
      questions: [
        {
          id: 6,
          question: "How Does Node.js Work?",
          blocks: [
            {
              type: "para",
              text: "Node.js lets developers use JavaScript on the server side — not just in the browser. Before Node.js, JavaScript could only run inside web browsers. Node.js changed that, allowing the same language to power the entire application.",
            },
            {
              type: "heading3",
              text: "Event-Driven & Non-Blocking: The Power of Node.js",
            },
            {
              type: "para",
              text: "Traditional servers handle one request at a time — if request A takes 5 seconds, request B waits. Node.js handles many requests simultaneously without making any of them wait unnecessarily.",
            },
            {
              type: "tip",
              icon: "☕",
              text: "Coffee Shop Analogy: A traditional server is one barista who makes one coffee fully before taking the next order. Node.js is a smart barista who takes many orders, starts all of them in parallel, and delivers each one as it is ready — nobody waits.",
            },
            {
              type: "heading3",
              text: "The Event Loop: How Node.js Juggles Everything",
            },
            {
              type: "para",
              text: "The Event Loop is the heart of Node.js. It constantly checks: is any pending task ready? When a database query finishes or an API response arrives, the event loop picks it up and processes it. This is how Node.js stays fast with thousands of simultaneous users.",
            },
          ],
        },
        {
          id: 7,
          question: "REST API Design",
          blocks: [
            {
              type: "para",
              text: "An API is how the frontend and backend communicate. Think of it as a waiter in a restaurant. The customer (frontend) tells the waiter what they want, the waiter takes the order to the kitchen (backend), and brings back what was requested.",
            },
            {
              type: "table",
              headers: ["HTTP Method", "Action", "Real Example"],
              rows: [
                [
                  "GET",
                  "Fetch or read existing data",
                  "Get the list of all products",
                ],
                ["POST", "Create new data", "Submit a new order"],
                [
                  "PUT",
                  "Update existing data",
                  "Edit your profile information",
                ],
                [
                  "DELETE",
                  "Remove data permanently",
                  "Delete a product from the catalog",
                ],
              ],
            },
            { type: "heading3", text: "Best Practices for Good API Design" },
            {
              type: "bullet",
              text: "Use clear URL names: /api/users is better than /api/u",
            },
            {
              type: "bullet",
              text: "Return proper status codes: 200 OK, 201 Created, 404 Not Found, 500 Server Error",
            },
            {
              type: "bullet",
              text: "Validate all incoming data before processing it",
            },
            {
              type: "bullet",
              text: "Keep routes organized with one file per feature (users, products, orders)",
            },
          ],
        },
        {
          id: 8,
          question: "Database Choice: SQL vs NoSQL",
          blocks: [
            {
              type: "para",
              text: "A database is where your website's data lives permanently. There are two main types, each with different strengths:",
            },
            {
              type: "table",
              headers: ["Feature", "SQL (PostgreSQL)", "NoSQL (MongoDB)"],
              rows: [
                [
                  "Data Structure",
                  "Tables with fixed columns like Excel",
                  "Flexible documents like JSON files",
                ],
                [
                  "Best For",
                  "Banking, accounting, strict relationships",
                  "Social media, e-commerce, real-time apps",
                ],
                [
                  "Scaling",
                  "Vertical — bigger server",
                  "Horizontal — more servers",
                ],
                [
                  "Schema",
                  "Rigid and defined upfront",
                  "Flexible, can change anytime",
                ],
              ],
            },
            {
              type: "para",
              text: "For most modern web apps — e-commerce, social platforms, SaaS — MongoDB is preferred because data structures often evolve as the product grows, and it scales horizontally to handle millions of records with ease.",
            },
          ],
        },
      ],
    },
    {
      id: 4,
      title: "Deployment",
      icon: FaRocket,
      color: "purple",
      questions: [
        {
          id: 9,
          question: "Website Launch Process",
          blocks: [
            {
              type: "para",
              text: "Launching a website is like opening a physical shop. You need to prepare everything behind the scenes before customers walk in. Here is the step-by-step process:",
            },
            {
              type: "numbered",
              text: "Build the frontend: React compiles all code into optimized HTML, CSS, and JavaScript files",
            },
            {
              type: "numbered",
              text: "Deploy the backend: Upload the Node.js application to a cloud server",
            },
            {
              type: "numbered",
              text: "Set up the database: Connect to a managed cloud database like MongoDB Atlas",
            },
            {
              type: "numbered",
              text: "Configure environment variables: Store secrets like API keys safely, never in the code",
            },
            {
              type: "numbered",
              text: "Connect the domain: Point your domain name to the server IP address",
            },
            {
              type: "numbered",
              text: "Install SSL Certificate: Enable HTTPS (the padlock icon). Always required.",
            },
            {
              type: "numbered",
              text: "Run final tests: Check that everything works correctly in the live environment",
            },
            {
              type: "numbered",
              text: "Set up monitoring: Watch for errors and performance issues in real time",
            },
            {
              type: "tip",
              icon: "🔒",
              text: 'SSL and HTTPS are non-negotiable. Without them, browsers show a "Not Secure" warning and users immediately lose trust. Always install SSL before going live.',
            },
          ],
        },
        {
          id: 10,
          question: "Deployment Platforms",
          blocks: [
            {
              type: "para",
              text: "You do not need to manage physical servers anymore. Cloud platforms handle the heavy lifting:",
            },
            {
              type: "table",
              headers: ["Platform", "Best For", "Cost"],
              rows: [
                [
                  "Vercel",
                  "React and Next.js frontend hosting",
                  "Free tier available",
                ],
                ["Render", "Node.js backend deployment", "Free tier available"],
                [
                  "AWS EC2",
                  "Full control for large-scale production",
                  "Pay as you use",
                ],
                [
                  "MongoDB Atlas",
                  "Managed cloud database hosting",
                  "Free tier available",
                ],
                [
                  "Cloudflare",
                  "CDN, DNS, DDoS protection, and caching",
                  "Free + paid plans",
                ],
                [
                  "Railway",
                  "Quick full-stack deployment",
                  "Usage-based pricing",
                ],
              ],
            },
            {
              type: "para",
              text: "Placing Cloudflare in front of your server dramatically improves performance and security. Cloudflare has servers in 300+ cities worldwide. Static content is cached at the nearest server — a visitor in Germany gets files from Frankfurt, not from India.",
            },
          ],
        },
      ],
    },
    {
      id: 5,
      title: "Maintenance",
      icon: FaTools,
      color: "orange",
      questions: [
        {
          id: 11,
          question: "Maintaining a Live Website",
          blocks: [
            {
              type: "para",
              text: "Launching a website is the beginning, not the end. A live website needs constant care — just like a car needs regular servicing to keep running smoothly.",
            },
            { type: "heading3", text: "Daily and Weekly Tasks" },
            {
              type: "bullet",
              text: "Monitor error logs: Check for crashes, failed API calls, and slow database queries",
            },
            {
              type: "bullet",
              text: "Review performance metrics: Is the site getting slower? Find out why.",
            },
            {
              type: "bullet",
              text: "Check uptime: Is the website accessible around the clock?",
            },
            { type: "heading3", text: "Monthly Tasks" },
            {
              type: "bullet",
              text: "Update dependencies: Keep libraries up to date to get security patches",
            },
            {
              type: "bullet",
              text: "Review user feedback: What features are users asking for?",
            },
            {
              type: "bullet",
              text: "Verify database backups: Confirm backups are happening regularly and are restorable",
            },
            { type: "heading3", text: "Tools Used for Maintenance" },
            {
              type: "table",
              headers: ["Tool", "What It Does"],
              rows: [
                [
                  "Sentry",
                  "Automatically catches and reports application errors",
                ],
                [
                  "Google Analytics",
                  "Tracks user behavior, page views, and traffic sources",
                ],
                [
                  "Cloudflare Analytics",
                  "Monitors traffic, security threats, and CDN performance",
                ],
                [
                  "Uptime Robot",
                  "Sends instant alerts when your website goes offline",
                ],
              ],
            },
          ],
        },
        {
          id: 12,
          question: "Scaling Applications",
          blocks: [
            {
              type: "para",
              text: "Scaling means making your website handle more users without slowing down or crashing. There are two main approaches:",
            },
            {
              type: "table",
              headers: ["Type", "What It Means", "When to Use"],
              rows: [
                [
                  "Vertical Scaling",
                  "Make existing server bigger with more RAM and CPU",
                  "Short-term, simpler apps",
                ],
                [
                  "Horizontal Scaling",
                  "Add more servers to share the traffic load",
                  "Large apps, millions of users",
                ],
              ],
            },
            {
              type: "bullet",
              text: "Load Balancer: Distributes user traffic across multiple servers automatically. If one server is busy, the next user goes to a free one.",
            },
            {
              type: "bullet",
              text: "Caching with Redis: Store frequently accessed data in fast memory so the database is not hit on every request.",
            },
            {
              type: "bullet",
              text: "Cloudflare CDN Layer: Reduces load on your origin server by serving cached content from nearby edge servers. Even a small server can handle massive traffic with Cloudflare in front.",
            },
            {
              type: "bullet",
              text: "Database Optimization: Add indexes to commonly searched fields and optimize slow queries.",
            },
          ],
        },
      ],
    },
    {
      id: 6,
      title: "Security",
      icon: FaShieldAlt,
      color: "red",
      questions: [
        {
          id: 13,
          question: "Common Security Threats",
          blocks: [
            {
              type: "para",
              text: "Every website on the internet faces attackers. Understanding the threats is the first step to defending against them effectively.",
            },
            {
              type: "table",
              headers: ["Threat", "Simple Explanation"],
              rows: [
                [
                  "SQL Injection",
                  "Attacker types malicious code into a form to access your database",
                ],
                [
                  "XSS (Cross-Site Scripting)",
                  "Attacker plants bad code in your site that runs in other users' browsers",
                ],
                [
                  "DDoS Attack",
                  "Thousands of fake requests flood your server until it crashes",
                ],
                [
                  "Brute Force Attack",
                  "A bot repeatedly guesses passwords until it finds the correct one",
                ],
                [
                  "Man-in-the-Middle",
                  "Attacker intercepts communication between user and server",
                ],
                [
                  "CSRF Attack",
                  "Tricks a logged-in user into unknowingly performing unwanted actions",
                ],
              ],
            },
          ],
        },
        {
          id: 14,
          question: "Protection Methods",
          blocks: [
            {
              type: "para",
              text: "Security works through layered defenses. No single solution is enough — you need multiple layers working together, like a building with locks, cameras, and security guards.",
            },
            {
              type: "bullet",
              text: "HTTPS Everywhere: All data must be encrypted. Never allow plain HTTP connections.",
            },
            {
              type: "bullet",
              text: "Password Hashing with bcrypt: Never store passwords as plain text. Convert them into an irreversible hash so even if the database is stolen, passwords cannot be read.",
            },
            {
              type: "bullet",
              text: "Input Validation: Never trust user input blindly. Always check and clean data before using it.",
            },
            {
              type: "bullet",
              text: "Rate Limiting: Limit how many requests one IP can make per minute. Stops brute-force attacks and bots.",
            },
            {
              type: "bullet",
              text: "Cloudflare DDoS Protection: Automatically detects and absorbs DDoS attacks before they reach your server.",
            },
            {
              type: "bullet",
              text: "Cloudflare WAF (Web Application Firewall): Filters malicious HTTP requests — blocks SQL injection, XSS, and known attack patterns automatically.",
            },
          ],
        },
        {
          id: 15,
          question: "Securing APIs",
          blocks: [
            {
              type: "para",
              text: "Your API is the door to your backend. An unsecured API is like leaving your house door wide open. Here is how to lock it properly:",
            },
            {
              type: "bullet",
              text: "JWT Authentication: When a user logs in, they receive a token (like a concert wristband). Every API request must include this token — without it, access is denied.",
            },
            {
              type: "bullet",
              text: "Role-Based Access Control (RBAC): Admins can do everything. Regular users can only access their own data. Not everyone can open every door.",
            },
            {
              type: "bullet",
              text: "Rate Limiting on APIs: Prevent one user or bot from making thousands of requests per second.",
            },
            {
              type: "bullet",
              text: "Secure HTTP Headers: Add headers like Content-Security-Policy and X-Frame-Options to block suspicious content.",
            },
            {
              type: "bullet",
              text: "Never Expose Secrets in Code: API keys and passwords must be in environment variables, never hardcoded.",
            },
            {
              type: "tip",
              icon: "🔑",
              text: "Cloudflare API Shield: Blocks unauthorized API access, detects abnormal usage patterns, and enforces rate limits at the network level before requests even reach your server.",
            },
          ],
        },
      ],
    },
    {
      id: 7,
      title: "Real-World Scenarios",
      icon: FaBullseye,
      color: "yellow",
      questions: [
        {
          id: 16,
          question: "How to Fix a Slow Website?",
          blocks: [
            {
              type: "para",
              text: "A slow website is one of the biggest reasons users leave and never return. Here is a systematic approach to diagnosing and fixing slowness:",
            },
            { type: "heading3", text: "Step 1: Diagnose First" },
            {
              type: "bullet",
              text: "Use Google PageSpeed Insights or Lighthouse to identify specific bottlenecks",
            },
            {
              type: "bullet",
              text: "Check server response times in browser developer tools under the Network tab",
            },
            { type: "heading3", text: "Step 2: Fix Frontend Issues" },
            {
              type: "bullet",
              text: "Compress and resize images — large unoptimized images are the #1 cause of slow pages",
            },
            {
              type: "bullet",
              text: "Enable lazy loading for images that appear below the visible area",
            },
            {
              type: "bullet",
              text: "Use code splitting so users only download JavaScript they need right now",
            },
            { type: "heading3", text: "Step 3: Fix Backend Issues" },
            {
              type: "bullet",
              text: "Add database indexes to fields that are searched or filtered frequently",
            },
            {
              type: "bullet",
              text: "Cache frequently requested data with Redis to avoid hitting the database on every request",
            },
            { type: "heading3", text: "Step 4: Use CDN and Cloudflare" },
            {
              type: "bullet",
              text: "Enable Cloudflare caching — static files served from the nearest server globally",
            },
            {
              type: "bullet",
              text: "Enable Cloudflare Auto Minify to compress HTML, CSS, and JavaScript automatically",
            },
            {
              type: "bullet",
              text: "Use Cloudflare Polish to auto-compress images and convert them to WebP format",
            },
            {
              type: "tip",
              icon: "⚡",
              text: "CDN Real Impact: A website loading from 10,000 km away might take 4-5 seconds. With Cloudflare CDN, the same content from 50 km away loads in under 300 milliseconds — a 10x speed improvement with zero code changes.",
            },
          ],
        },
        {
          id: 17,
          question: "Website Down: Troubleshooting Steps",
          blocks: [
            {
              type: "para",
              text: "When a website goes down, every minute costs money and reputation. Act fast and systematically:",
            },
            {
              type: "numbered",
              text: "Confirm it is really down: Visit downforeveryoneorjustme.com to rule out a local issue",
            },
            {
              type: "numbered",
              text: "Check server status: Log into your hosting dashboard — out of memory? Disk full?",
            },
            {
              type: "numbered",
              text: "Check application logs: Look for crash reports or unhandled exceptions in Node.js logs",
            },
            {
              type: "numbered",
              text: "Check database connection: Is the database running and accepting connections?",
            },
            {
              type: "numbered",
              text: "Check Cloudflare dashboard: Is your origin server reachable from Cloudflare?",
            },
            {
              type: "numbered",
              text: "Restart services: Restart the Node.js app, web server (Nginx), or database if crashed",
            },
            {
              type: "numbered",
              text: "Check recent deployments: Did a recent code change cause this? Roll back if needed.",
            },
            {
              type: "numbered",
              text: "Communicate with users: Post a status update so users know you are working on it",
            },
            {
              type: "numbered",
              text: "Post-mortem: After fixing, document what went wrong and how to prevent it next time",
            },
            {
              type: "tip",
              icon: "🛡️",
              text: "Cloudflare Always Online: Even if your origin server crashes, Cloudflare serves a cached version to visitors. Users see your last known good version instead of an error page — giving you time to fix without complete outage.",
            },
          ],
        },
        {
          id: 18,
          question: "Website Hacked: Incident Response",
          blocks: [
            {
              type: "para",
              text: "A security breach is every developer's worst nightmare. A fast and organized response can minimize the damage significantly. Here is the playbook:",
            },
            {
              type: "numbered",
              text: "Take the site offline immediately: Stops further damage and prevents the attacker from harming visitors",
            },
            {
              type: "numbered",
              text: "Preserve evidence: Take snapshots of logs before cleaning anything — you need them to understand the breach",
            },
            {
              type: "numbered",
              text: "Identify the entry point: Check access logs, file modification dates, and application code",
            },
            {
              type: "numbered",
              text: "Remove malicious code: Scan all files for injected scripts, hidden backdoors, or unauthorized changes",
            },
            {
              type: "numbered",
              text: "Restore from a clean backup: Use a verified backup from before the breach",
            },
            {
              type: "numbered",
              text: "Patch the vulnerability: Fix the specific security hole. Update outdated libraries or fix insecure code.",
            },
            {
              type: "numbered",
              text: "Reset all credentials: Change every password, API key, database credential, and access token",
            },
            {
              type: "numbered",
              text: "Notify affected users: If user data was compromised, inform them — this is a legal requirement in many countries",
            },
            {
              type: "numbered",
              text: "Strengthen defenses: Enable Cloudflare WAF, tighten API security, add two-factor authentication",
            },
            {
              type: "numbered",
              text: "Monitor closely: Watch logs carefully for the next 72 hours for signs of re-entry",
            },
            {
              type: "tip",
              icon: "🚨",
              text: "Cloudflare Under Attack Mode: Immediately enable this after a breach. It adds an extra verification challenge before every request, blocking automated attack tools instantly while real users can still get through.",
            },
          ],
        },
      ],
    },
  ],
};
