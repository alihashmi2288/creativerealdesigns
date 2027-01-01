/**
 * AI services and products. The third service group, after Core and Growth.
 * The /services/ai page, the Services menu, /services, the quote form and the
 * sitemap all read from here.
 */

export const AI_PAGE_HREF = "/services/ai";

export interface AiService {
  /** Also the anchor on /services/ai. */
  id: "chatbots" | "agents" | "automation" | "assistants" | "app-repair";
  title: string;
  navDesc: string;
  text: string;
  /** Option selected in the quote form. */
  quote: string;
}

export const AI_SERVICES: AiService[] = [
  {
    id: "chatbots",
    title: "AI chatbot integration",
    navDesc: "For your website and WhatsApp",
    text: "A chatbot for your website or WhatsApp that answers from your own documents and shows where each answer came from. When it isn't sure, it hands the chat to a person.",
    quote: "AI Chatbot Integration",
  },
  {
    id: "agents",
    title: "AI agents",
    navDesc: "Book, follow up and update for you",
    text: "A chatbot replies. An agent also checks the calendar, moves the booking and tells the customer. Works over chat, WhatsApp, email and phone.",
    quote: "AI Agent Development",
  },
  {
    id: "automation",
    title: "Workflow automation",
    navDesc: "Connect your store, CRM and accounts",
    text: "One order often means typing the same details into several tools. We connect them, so the update happens once.",
    quote: "AI Workflow Automation",
  },
  {
    id: "assistants",
    title: "ChatGPT and Claude connection",
    navDesc: "Ask about your live business data",
    text: "Your team asks ChatGPT or Claude about live stock, orders or customers. Your server decides who can see what.",
    quote: "ChatGPT & Claude Connection",
  },
  {
    id: "app-repair",
    title: "AI-built app repair",
    navDesc: "Make a Lovable or Bolt app safe to launch",
    text: "Built something in Lovable, Bolt, Replit or Cursor? We secure the logins, protect the data and test it before launch.",
    quote: "AI-Built App Repair",
  },
];

export interface AiProduct {
  /** Also the anchor on /services/ai and the image name. */
  slug: string;
  name: string;
  group: "business" | "industry";
  line: string;
  includes: string[];
  /** What an agent could take over inside this product. */
  agent: string;
}

export const AI_PRODUCT_GROUPS = [
  { id: "business", label: "For any business" },
  { id: "industry", label: "For your industry" },
] as const;

export const AI_PRODUCTS: AiProduct[] = [
  {
    slug: "ai-ops",
    name: "AI Ops",
    group: "business",
    line: "One desk for your AI receptionist, your company knowledge and the bookings they bring in.",
    includes: ["AI receptionist", "Knowledge base", "Leads and bookings", "Accuracy tests"],
    agent: "Answer a customer from your own files, then book the appointment.",
  },
  {
    slug: "crm",
    name: "CRM",
    group: "business",
    line: "Follow every lead from first message to paid invoice, with WhatsApp in the same place.",
    includes: ["Leads and deals", "Quotes and invoices", "Support tickets", "WhatsApp and AI hub"],
    agent: "Turn a WhatsApp message into a lead and draft the quote.",
  },
  {
    slug: "erp",
    name: "ERP",
    group: "business",
    line: "Run construction and property projects, from purchase requests to double-entry accounts.",
    includes: ["Projects", "Property units and sales", "Procurement", "Accounting"],
    agent: "Read a supplier invoice and prepare the entry for approval.",
  },
  {
    slug: "hrm",
    name: "HRM",
    group: "business",
    line: "Attendance, leave, payroll and payslips for the whole team, plus hiring.",
    includes: ["Attendance", "Leave and expenses", "Payroll and payslips", "Recruitment"],
    agent: "Check a leave request against your policy before a manager sees it.",
  },
  {
    slug: "booking-pos",
    name: "Booking and POS",
    group: "business",
    line: "Take bookings online, check guests in by QR code and ring up sales at the counter.",
    includes: ["Online booking", "QR check-in", "Touch checkout", "Stock"],
    agent: "Move a booking by message and warn you when stock runs low.",
  },
  {
    slug: "client-portal",
    name: "Client Portal",
    group: "business",
    line: "Give clients one place to order, approve work, send requests and pay.",
    includes: ["Service catalogue", "Sign-offs", "Messages and files", "Billing"],
    agent: "Sort new requests and draft the first reply.",
  },
  {
    slug: "lms",
    name: "LMS",
    group: "business",
    line: "Run courses with lessons, graded quizzes and certificates under your own brand.",
    includes: ["Courses", "Quizzes and grading", "Certificates", "Fees"],
    agent: "Answer student questions from the course material.",
  },
  {
    slug: "property-os",
    name: "Property OS",
    group: "industry",
    line: "Track units, leases, rent and post-dated cheques, with a portal for tenants.",
    includes: ["Units and leases", "Post-dated cheques", "Maintenance", "Tenant portal"],
    agent: "Take a repair report from a tenant and open the job.",
  },
  {
    slug: "clinic-hms",
    name: "Clinic HMS",
    group: "industry",
    line: "Move patients from the waiting room to the pharmacy with one shared record.",
    includes: ["Queue and TV display", "Patient records", "Lab and pharmacy", "Billing"],
    agent: "Remind patients about visits and offer out cancelled slots.",
  },
  {
    slug: "school-erp",
    name: "School ERP",
    group: "industry",
    line: "Admissions, timetables, exams and fees for the school, and a portal for parents.",
    includes: ["Admissions", "Timetable", "Exams and reports", "Fees and parent portal"],
    agent: "Answer parents about fees, timetables and exam dates.",
  },
  {
    slug: "wms-logistics",
    name: "WMS Logistics",
    group: "industry",
    line: "Know what sits in every bin, what is on the road and who signed for it.",
    includes: ["Warehouse bins", "Pick, pack and ship", "Routes and delivery proof", "Public tracking"],
    agent: "Tell customers where their delivery is, day or night.",
  },
  {
    slug: "legal-desk",
    name: "Legal Desk",
    group: "industry",
    line: "Court dates, matters, billable time and client trust money for law firms.",
    includes: ["Court diary", "Matters", "Time and trust accounts", "Legal drafting"],
    agent: "Write the first draft of a notice for a lawyer to check.",
  },
];

export const aiProductDemo = (slug: string) => `https://realm-ops-${slug}.vercel.app`;
export const aiProductQuote = (name: string) => `${name}: my own version`;

/** Always shown in US dollars. The regional price table has no matching amounts for these. */
export const AI_PRICE_STEPS = [
  {
    title: "Prove it",
    price: "$1,200",
    unit: "to start",
    when: "5 working days",
    text: "We follow one job with your team and build a working prototype, or adapt one of the 12 products, on your sample data.",
    gets: ["A map of the job, step by step", "A prototype you can use", "An estimate of monthly running costs"],
    decide: "You choose: go ahead or stop.",
  },
  {
    title: "Build it",
    price: "$3,500",
    unit: "to start, in total",
    when: "Timing agreed in your quote",
    text: "We finish the system and connect your tools. The $1,200 you already paid counts toward this price.",
    gets: ["Tested on your real cases", "Approval steps and activity records", "Team training and full handover"],
    decide: "You approve the handover.",
  },
  {
    title: "Look after it",
    price: "$600",
    unit: "a month, optional",
    when: "Start or stop when you like",
    text: "We keep watching and improving it after launch. Your system keeps running without this plan.",
    gets: ["Uptime and error monitoring", "Accuracy checks and tuning", "Updates when AI models change"],
    decide: "You can also run it yourselves.",
  },
];

export const AI_OWNED = [
  { title: "Source code", text: "In your own repository, with notes another developer can follow." },
  { title: "Database", text: "Your records, in your account, with backups." },
  { title: "Cloud account", text: "You are the owner. You see the bills and control access." },
  { title: "AI accounts", text: "Usage is billed to you directly by the AI company." },
  { title: "Written guide", text: "How to run it, change it and what to do if something fails." },
  { title: "Trained team", text: "The people who will use it have practised on real cases." },
];

export const AI_FAQS = [
  {
    q: "Can you add a chatbot to the website I already have?",
    a: "Yes. It can go on WordPress, Shopify, Wix and custom-built websites, and the same chatbot can answer on WhatsApp. We check your site and tools before you commit.",
  },
  {
    q: "What happens when the AI doesn't know the answer?",
    a: "It says so and passes the conversation to a person with a short summary, so your customer doesn't have to repeat themselves. We test for this case before launch.",
  },
  {
    q: "Can you change one of the 12 products to fit my business?",
    a: "Yes, each demo is a starting point. We put your brand on it, add or remove modules, follow your local rules and connect your tools. Your version starts with a clean, private database.",
  },
  {
    q: "Are my files used to train AI models?",
    a: "We use business AI services under terms that exclude your data from training, and we show you those terms before any file is connected.",
  },
  {
    q: "What will I pay other companies?",
    a: "Cloud hosting, AI usage and any phone or WhatsApp fees come to you directly from those providers, with nothing added by us. You get an estimate before launch.",
  },
  {
    q: "Am I tied to one AI company?",
    a: "No. We build it so the AI model can be swapped. If prices or quality change, you can move without rebuilding the rest.",
  },
];
