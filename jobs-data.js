(function (global) {
    const CATEGORIES = [
        {
            slug: "graphics-design",
            name: "Graphics & Design",
            subtitle: "Where great ideas take shape.",
            images: [
                "img/jobs/design-1.jpg",
                "img/jobs/design-2.jpg",
                "img/jobs/design-3.jpg",
                "img/jobs/design-4.jpg"
            ],
            subcategories: [
                {
                    slug: "minimalist-logo-design",
                    name: "Minimalist Logo Design",
                    icon: "pen",
                    roles: [
                        "Brand Identity Designer", "Minimalist Logo Specialist", "Visual Mark Designer",
                        "Startup Brand Designer", "Monogram & Wordmark Artist", "Corporate Identity Designer",
                        "Rebrand Visual Specialist", "Packaging & Logo Designer", "Iconography & Logo Designer",
                        "Boutique Brand Designer", "Fintech Logo Designer", "Hospitality Brand Designer",
                        "SaaS Brand Mark Designer", "Apparel Logo Designer", "Studio Identity Lead",
                        "Creative Brand Architect", "Luxury Brand Designer", "Retail Identity Designer",
                        "Vector Logo Craftsman", "Brand Guidelines Designer"
                    ]
                },
                {
                    slug: "illustration",
                    name: "Illustration",
                    icon: "brush",
                    roles: [
                        "Editorial Illustrator", "Character Concept Artist", "Children's Book Illustrator",
                        "Vector Brand Illustrator", "Packaging Illustrator", "Digital Storyboard Artist",
                        "Isometric Tech Illustrator", "Botanical & Print Illustrator", "Product Onboarding Illustrator",
                        "Merchandise & Apparel Artist", "Game Environment Illustrator", "Medical & Scientific Illustrator",
                        "Comic & Graphic Novel Artist", "Architectural Sketch Artist", "Pattern & Surface Designer",
                        "Mascot & Sticker Designer", "Campaign Key-Art Illustrator", "Album Cover Illustrator",
                        "Social Media Comic Artist", "Custom Icon Illustrator"
                    ]
                },
                {
                    slug: "website-design",
                    name: "Website Design",
                    icon: "monitor",
                    roles: [
                        "Senior UI/UX Designer", "Webflow & Landing Page Designer", "SaaS Product Designer",
                        "E-Commerce Storefront Designer", "Responsive Web Designer", "Design Systems Designer",
                        "Conversion-Focused Web Designer", "Portfolio & Agency Web Designer", "Interactive Prototype Designer",
                        "Mobile-First Web Designer", "Fintech Dashboard Designer", "Healthcare Portal UI Designer",
                        "B2B Marketing Site Designer", "Figma Component Architect", "Accessibility UI Specialist",
                        "Editorial Web Layout Designer", "Checkout Flow UX Designer", "Booking Platform UI Designer",
                        "Startup MVP UI Designer", "Visual Web Experience Designer"
                    ]
                },
                {
                    slug: "architecture-interior-design",
                    name: "Architecture and Interior Design",
                    icon: "home",
                    roles: [
                        "Interior Space Planner", "3D Architectural Visualizer", "Commercial Cafe Interior Designer",
                        "Residential Concept Designer", "CAD & Revit Drafter", "Retail Storefront Designer",
                        "Hospitality Lounge Designer", "Sustainable Material Specialist", "Lighting & Ambience Designer",
                        "Bespoke Furniture Designer", "Office Workspace Architect", "Landscape & Patio Designer",
                        "Exhibition & Booth Designer", "Kitchen & Bath Remodel Designer", "Co-Working Space Planner",
                        "Tiny Home & Modular Designer", "Showroom Visual Merchandiser", "Acoustic Interior Specialist",
                        "Facade & Exterior Renderer", "Boutique Hotel Designer"
                    ]
                },
                {
                    slug: "image-editing",
                    name: "Image Editing",
                    icon: "sliders",
                    roles: [
                        "E-Commerce Photo Retoucher", "Product Composite Specialist", "Fashion & Beauty Retoucher",
                        "Real Estate HDR Editor", "Color Grading Specialist", "Background Removal & Cutout Pro",
                        "Catalog & Lookbook Editor", "Food Photography Retoucher", "Jewelry Macro Retoucher",
                        "Automotive Photo Editor", "Portrait & Headshot Retoucher", "Print Pre-Press Image Editor",
                        "Social Ad Visual Retoucher", "Architectural Photo Cleanup", "Vintage Photo Restoration Pro",
                        "Marketplace Listing Editor", "Studio Lighting Enhancer", "Packaging Mockup Specialist",
                        "Editorial Magazine Retoucher", "Batch Catalog Photo Editor"
                    ]
                }
            ],
            faqs: [
                {
                    q: "What is graphic design?",
                    a: "Graphic design is the craft of combining typography, imagery, color, and layout to communicate ideas clearly across print and digital media—from brand identities and websites to packaging and marketing campaigns."
                },
                {
                    q: "How to hire top graphic designers?",
                    a: "Define your project scope, share visual references, and review each candidate's portfolio for style fit and clarity. On CluckIn, you can post a detailed brief or browse verified design roles to connect with vetted talent quickly."
                },
                {
                    q: "How much does it cost to hire a graphic designer?",
                    a: "Rates depend on experience and scope: freelance designers typically charge ₱500–₱1,500/hr ($15–$60/hr), while full-time mid-to-senior designers range from ₱35,000–₱85,000/mo ($1,200–$3,500/mo)."
                },
                {
                    q: "How do I write a good creative design brief?",
                    a: "Include your company background, target audience, required deliverables (sizes/formats), timeline, budget range, and 2–3 visual examples you admire so designers can align immediately."
                },
                {
                    q: "Can I hire a graphic designer within 48 hours on CluckIn?",
                    a: "Yes. Most employers receive qualified portfolio applications within hours of posting and connect with their first match in under 48 hours."
                },
                {
                    q: "Why does strong graphic design matter for growing businesses?",
                    a: "Consistent, thoughtful design builds immediate trust, differentiates your brand in crowded markets, and improves conversion rates across ads, websites, and product packaging."
                }
            ]
        },
        {
            slug: "programming-tech",
            name: "Programming & Tech",
            subtitle: "Build reliable software, faster.",
            images: [
                "img/jobs/tech-1.jpg",
                "img/jobs/tech-2.jpg"
            ],
            subcategories: [
                {
                    slug: "web-development",
                    name: "Web Development",
                    icon: "code",
                    roles: [
                        "Frontend React Developer", "Full-Stack JavaScript Engineer", "Next.js Web Developer",
                        "Node.js Backend Engineer", "WordPress & WooCommerce Dev", "Shopify Custom Theme Dev",
                        "TypeScript UI Engineer", "Python Django Developer", "Laravel PHP Developer",
                        "REST & GraphQL API Developer", "Web Performance Engineer", "Static Site & Jamstack Dev",
                        "SaaS Web Application Dev", "HTML5 & CSS3 Specialist", "Vue.js Frontend Developer",
                        "Accessibility Web Engineer", "Payment Integration Developer", "Booking Portal Developer",
                        "CMS Migration Engineer", "Headless Commerce Developer"
                    ]
                },
                {
                    slug: "mobile-app-development",
                    name: "Mobile App Development",
                    icon: "smartphone",
                    roles: [
                        "Flutter Cross-Platform Dev", "React Native Engineer", "iOS Swift Developer",
                        "Android Kotlin Developer", "Mobile UI/UX Engineer", "Fintech Mobile App Dev",
                        "On-Demand Delivery App Dev", "Health & Fitness App Dev", "Offline-First Mobile Dev",
                        "Push & Real-Time Chat Dev", "App Store Release Specialist", "Mobile SDK Integrator",
                        "E-Commerce Mobile App Dev", "Wearable & WatchOS Dev", "Tablet POS App Developer",
                        "Mobile Performance Tuner", "ARCore / ARKit Developer", "Audio Streaming App Dev",
                        "Booking & Loyalty App Dev", "Mobile QA & Crash Fixer"
                    ]
                },
                {
                    slug: "qa-software-testing",
                    name: "QA & Software Testing",
                    icon: "check",
                    roles: [
                        "Manual QA Tester", "Playwright Automation Engineer", "Cypress E2E Test Engineer",
                        "Mobile App QA Specialist", "API & Postman Test Engineer", "Load & Performance Tester",
                        "Security & Pen-Test Analyst", "Regression Testing Lead", "Accessibility QA Auditor",
                        "Cross-Browser QA Specialist", "E-Commerce Checkout QA", "Game Playtest & Bug Analyst",
                        "CI/CD Test Pipeline Engineer", "Selenium WebDriver Engineer", "UAT Coordination Specialist",
                        "Localization QA Tester", "SaaS Release Gatekeeper", "Fintech Compliance Tester",
                        "Unit & Integration Test Dev", "Exploratory Bug Hunter"
                    ]
                },
                {
                    slug: "database-cloud",
                    name: "Database & Cloud",
                    icon: "database",
                    roles: [
                        "AWS Cloud Architect", "PostgreSQL Database Admin", "DevOps & Docker Engineer",
                        "Kubernetes Cluster Engineer", "Firebase & Supabase Engineer", "Cloud Cost Optimizer",
                        "CI/CD GitHub Actions Pro", "Terraform Infrastructure Dev", "Data Warehouse Engineer",
                        "MongoDB Schema Specialist", "GCP Cloud Run Engineer", "Redis Caching Architect",
                        "Serverless Lambda Developer", "Backup & Disaster Recovery Pro", "Linux SysAdmin Specialist",
                        "SQL Query Performance Tuner", "Multi-Tenant DB Architect", "API Gateway & CDN Engineer",
                        "Monitoring & Grafana Lead", "Zero-Downtime Migration Dev"
                    ]
                },
                {
                    slug: "cybersecurity-it",
                    name: "Cybersecurity & IT",
                    icon: "shield",
                    roles: [
                        "Web App Penetration Tester", "SOC Security Analyst", "Cloud Security Engineer",
                        "IT Helpdesk & Support Lead", "Network & VPN Administrator", "GDPR & SOC2 Compliance Pro",
                        "Vulnerability Assessment Pro", "IAM & SSO Implementation Dev", "Endpoint Security Specialist",
                        "Email & Phishing Defense Pro", "Smart Contract Auditor", "Firewall & Zero-Trust Eng",
                        "Incident Response Specialist", "Mac & Windows Fleet Admin", "Google Workspace Admin",
                        "API Security Reviewer", "Backup & Ransomware Auditor", "Wi-Fi & Office Network Tech",
                        "Security Awareness Trainer", "Data Privacy & DLP Analyst"
                    ]
                }
            ],
            faqs: [
                {
                    q: "What tech roles can I hire for on CluckIn?",
                    a: "You can hire frontend, backend, full-stack, mobile, QA, DevOps, cloud, and cybersecurity specialists for freelance sprints, part-time retainers, or full-time positions."
                },
                {
                    q: "How should I evaluate a developer's technical fit?",
                    a: "Review live demos, GitHub repositories, or architecture case studies, and consider a short paid trial task that mirrors real work on your codebase."
                },
                {
                    q: "What are typical developer rates?",
                    a: "Hourly rates generally range from ₱600–₱2,200/hr ($20–$85/hr) depending on stack seniority, while full-time salaries span ₱50,000–₱160,000/mo ($2,000–$6,500/mo)."
                },
                {
                    q: "Do developers on CluckIn work with existing teams?",
                    a: "Yes. Many engineers integrate seamlessly into existing Slack, Jira, Linear, and GitHub workflows across time zones."
                },
                {
                    q: "What should be in a software job post?",
                    a: "Specify your tech stack, current product stage, key milestones for the first 30–90 days, work setup (remote/hybrid), and compensation range."
                },
                {
                    q: "Can I hire a developer for a short-term MVP?",
                    a: "Absolutely. Filter by project-based or contract roles to find builders experienced in shipping MVPs quickly."
                }
            ]
        },
        {
            slug: "digital-marketing",
            name: "Digital Marketing",
            subtitle: "Grow your audience and convert with clarity.",
            images: [
                "img/jobs/marketing-1.jpg",
                "img/jobs/marketing-2.jpg"
            ],
            subcategories: [
                {
                    slug: "social-media-management",
                    name: "Social Media Management",
                    icon: "share",
                    roles: [
                        "Social Media Manager", "Instagram & TikTok Strategist", "Community & Discord Manager",
                        "LinkedIn B2B Growth Manager", "Creator Partnerships Lead", "Social Content Calendar Pro",
                        "Short-Form Viral Strategist", "Hospitality Social Manager", "Fashion Brand Social Lead",
                        "Facebook Group Moderator", "Social Listening & Trends Pro", "Influencer Outreach Coordinator",
                        "YouTube Channel Manager", "Pinterest Traffic Strategist", "Launch Campaign Social Lead",
                        "Customer Engagement Specialist", "UGC Campaign Coordinator", "Multi-Brand Social Planner",
                        "Real-Time Event Live Poster", "Social Analytics Reporter"
                    ]
                },
                {
                    slug: "seo-sem",
                    name: "SEO & SEM",
                    icon: "search",
                    roles: [
                        "Technical SEO Specialist", "On-Page & Content SEO Lead", "Local SEO & Maps Strategist",
                        "Link Building & Digital PR Pro", "E-Commerce SEO Architect", "Google Ads Search Specialist",
                        "Keyword Research Strategist", "Core Web Vitals SEO Auditor", "SaaS Organic Growth Lead",
                        "International Multilingual SEO", "YouTube Search & Discovery Pro", "App Store Optimization (ASO)",
                        "Shopify SEO & Schema Pro", "B2B Organic Funnel Strategist", "Site Migration SEO Guard",
                        "Competitor Gap Analyst", "Programmatic SEO Specialist", "Affiliate SEO Growth Lead",
                        "News & Discover SEO Pro", "Search Console Reporting Pro"
                    ]
                },
                {
                    slug: "content-marketing",
                    name: "Content Marketing",
                    icon: "file",
                    roles: [
                        "Content Marketing Manager", "B2B Thought Leadership Lead", "Case Study & Whitepaper Pro",
                        "Newsletter Growth Strategist", "Lead Magnet & Ebook Creator", "Brand Storytelling Strategist",
                        "Product Marketing Writer", "Video Script & Funnel Strategist", "Podcast Content Repurposer",
                        "Organic Editorial Director", "Customer Journey Content Lead", "Community Blog Editor",
                        "Launch Press Kit Strategist", "Infographic Content Planner", "Webinar & Event Marketer",
                        "Knowledge Base Content Lead", "PR & Media Outreach Writer", "Partner Co-Marketing Lead",
                        "Demand Gen Content Specialist", "Content Audit & Refresh Pro"
                    ]
                },
                {
                    slug: "email-crm-marketing",
                    name: "Email & CRM Marketing",
                    icon: "mail",
                    roles: [
                        "Klaviyo Retention Specialist", "HubSpot CRM Automation Pro", "Lifecycle Email Strategist",
                        "Drip Campaign Copywriter", "Abandoned Cart Flow Builder", "B2B Cold Outreach Specialist",
                        "Mailchimp & Brevo Designer", "Subscriber Segmentation Pro", "Deliverability & Warmup Tech",
                        "SaaS Onboarding Email Pro", "VIP Loyalty Program Marketer", "SMS & Push Retention Lead",
                        "A/B Subject Line Optimizer", "Newsletter Monetization Pro", "Customer Win-Back Strategist",
                        "Salesforce Marketing Cloud Pro", "Post-Purchase Upsell Builder", "Lead Scoring & Nurture Pro",
                        "Interactive AMP Email Dev", "CRM Hygiene & Migration Pro"
                    ]
                },
                {
                    slug: "performance-ads",
                    name: "Performance Ads",
                    icon: "trending",
                    roles: [
                        "Meta Ads Media Buyer", "Google Shopping & PMax Pro", "TikTok Ads Creative Strategist",
                        "YouTube Pre-Roll Media Buyer", "LinkedIn B2B Paid Ads Lead", "ROAS & Funnel Optimizer",
                        "Retargeting Campaign Manager", "App Install Ads Specialist", "Programmatic Display Buyer",
                        "Landing Page CRO & Ads Pro", "Amazon & Marketplace Ads Pro", "Local Lead-Gen Ads Manager",
                        "Creative Testing Media Buyer", "Pinterest & Snap Ads Buyer", "B2B ABM Paid Strategist",
                        "GA4 & Pixel Attribution Pro", "Seasonal Promo Ads Manager", "SaaS Paid Acquisition Lead",
                        "Podcast & Audio Ad Buyer", "Cross-Channel Budget Analyst"
                    ]
                }
            ],
            faqs: [
                {
                    q: "Which digital marketing channel should I prioritize first?",
                    a: "For immediate leads or sales, start with Performance Ads or Email/CRM flows. For compounding long-term traffic, invest in SEO and Content Marketing."
                },
                {
                    q: "How do I measure ROI from a marketing hire?",
                    a: "Set clear KPIs upfront—such as cost per acquisition (CPA), return on ad spend (ROAS), organic traffic growth, or qualified demo bookings."
                },
                {
                    q: "Can I hire part-time or fractional marketers?",
                    a: "Yes. Many startups hire fractional growth leads or part-time social media managers for 10–20 hours a week before scaling to full-time."
                },
                {
                    q: "Do marketers bring their own analytics tools?",
                    a: "Marketers typically work inside your existing GA4, Meta Business Suite, Google Ads, HubSpot, or Klaviyo accounts with proper role permissions."
                },
                {
                    q: "How fast can a campaign go live?",
                    a: "An experienced media buyer or email specialist can audit your account and launch initial campaigns within 5–10 business days."
                },
                {
                    q: "What should I include in a marketing job brief?",
                    a: "Share your target customer, monthly ad/marketing budget, current tools, and the primary goal for the next 90 days."
                }
            ]
        },
        {
            slug: "writing-translation",
            name: "Writing & Translation",
            subtitle: "Clear words that inform, persuade, and connect.",
            images: [
                "img/jobs/writing-1.jpg",
                "img/jobs/writing-2.jpg"
            ],
            subcategories: [
                {
                    slug: "copywriting",
                    name: "Copywriting",
                    icon: "edit",
                    roles: [
                        "Conversion Landing Page Writer", "Ad & Social Hook Copywriter", "E-Commerce Product Copywriter",
                        "Brand Voice & Tagline Writer", "Sales Funnel Email Writer", "SaaS Website Copywriter",
                        "Video & Commercial Scriptwriter", "Packaging & Label Copywriter", "Direct Response Copywriter",
                        "UX Microcopy & Product Writer", "App Store Description Writer", "Pitch Deck Narrative Writer",
                        "Real Estate Listing Copywriter", "Hospitality & Menu Copywriter", "Press Release Copywriter",
                        "Podcast Ad Read Writer", "Crowdfunding Campaign Writer", "B2B Brochure & One-Pager Pro",
                        "Chatbot Conversation Writer", "Event & Keynote Scriptwriter"
                    ]
                },
                {
                    slug: "technical-writing",
                    name: "Technical Writing",
                    icon: "book",
                    roles: [
                        "API & SDK Documentation Writer", "SaaS Help Center Architect", "Developer Onboarding Writer",
                        "SOP & Internal Playbook Writer", "Hardware & User Manual Writer", "Cybersecurity Policy Writer",
                        "Cloud Architecture Doc Writer", "Release Notes & Changelog Pro", "Medical & Clinical Tech Writer",
                        "Engineering RFC & Spec Writer", "RFP & Grant Proposal Writer", "Fintech Compliance Doc Writer",
                        "AI Prompt & Model Doc Writer", "Markdown & Docs-as-Code Pro", "Training & LMS Curriculum Pro",
                        "ISO & Quality Manual Writer", "Data Privacy Policy Drafter", "B2B Integration Guide Writer",
                        "Product Requirements Writer", "Troubleshooting Guide Specialist"
                    ]
                },
                {
                    slug: "content-blog-writing",
                    name: "Content & Blog Writing",
                    icon: "file",
                    roles: [
                        "SEO Long-Form Blog Writer", "Tech & SaaS Feature Writer", "Finance & Investing Columnist",
                        "Health & Wellness Article Pro", "Travel & Lifestyle Ghostwriter", "Executive LinkedIn Ghostwriter",
                        "Industry Trend & Research Pro", "Customer Story & Case Writer", "E-Learning Course Writer",
                        "Newsletter Columnist", "Food & Culinary Feature Writer", "Parenting & Education Writer",
                        "Sustainability & ESG Writer", "Real Estate Market Writer", "HR & Workplace Culture Writer",
                        "Book & Memoir Ghostwriter", "Listicle & Comparison Writer", "Interview & Q&A Feature Pro",
                        "Legal & Policy Plain-Language", "B2B Whitepaper Researcher"
                    ]
                },
                {
                    slug: "translation-localization",
                    name: "Translation & Localization",
                    icon: "globe",
                    roles: [
                        "English–Tagalog Translator", "English–Japanese Localizer", "English–Spanish Translator",
                        "App & UI String Localizer", "Subtitle & Caption Translator", "Legal Document Translator",
                        "Medical & Pharma Translator", "E-Commerce Catalog Localizer", "Game Dialogue Localizer",
                        "Marketing Transcreation Pro", "Korean–English Translator", "Mandarin–English Translator",
                        "French–English Translator", "German–English Translator", "Website Multilingual Editor",
                        "Academic Paper Translator", "Financial Report Translator", "Tourism & Hospitality Localizer",
                        "Voiceover Script Translator", "Cultural Adaptation Reviewer"
                    ]
                },
                {
                    slug: "proofreading-editing",
                    name: "Proofreading & Editing",
                    icon: "check",
                    roles: [
                        "Senior Copy Editor", "Manuscript Line Editor", "Academic Thesis Proofreader",
                        "Business Proposal Polisher", "AI-Draft Humanizer & Editor", "APA / MLA Style Formatter",
                        "Magazine & Journal Sub-Editor", "Pitch Deck Grammar & Clarity", "E-Book Formatting & Proofing",
                        "Newsletter Managing Editor", "Grant Application Editor", "Resume & Bio Wordsmith",
                        "Bilingual Proofreading Pro", "Legal Brief Proofreader", "Podcast Transcript Editor",
                        "Fact-Checking & Citation Pro", "Brand Tone Consistency Editor", "Technical Manual Proofreader",
                        "Website Audit & Typo Fixer", "Book Developmental Editor"
                    ]
                }
            ],
            faqs: [
                {
                    q: "How do I choose between a copywriter and a content writer?",
                    a: "Hire a copywriter for persuasive, conversion-focused pages, ads, and emails; hire a content writer for educational blogs, guides, and long-form storytelling."
                },
                {
                    q: "Are translations done by native speakers?",
                    a: "Yes. Always request native fluency in the target language and familiarity with your regional market for natural localization."
                },
                {
                    q: "What is included in proofreading vs. developmental editing?",
                    a: "Proofreading fixes grammar, spelling, and punctuation, while developmental editing restructures arguments, flow, and tone."
                },
                {
                    q: "How are writing projects typically priced?",
                    a: "Writers charge per word, per deliverable (e.g., ₱1,500–₱6,000 per article), or via monthly retainers for ongoing editorial calendars."
                },
                {
                    q: "Can writers adapt to our existing brand voice?",
                    a: "Yes—share a brief style guide or 2–3 sample pieces you love so the writer can match your exact tone."
                },
                {
                    q: "Do writers handle SEO keyword integration?",
                    a: "SEO content writers naturally weave target keywords, headings, and meta descriptions into readable, human-first articles."
                }
            ]
        },
        {
            slug: "video-animation",
            name: "Video & Animation",
            subtitle: "Bring stories to life, frame by frame.",
            images: [
                "img/jobs/video-1.jpg",
                "img/jobs/video-2.jpg"
            ],
            subcategories: [
                {
                    slug: "video-editing",
                    name: "Video Editing",
                    icon: "film",
                    roles: [
                        "YouTube Long-Form Editor", "Documentary & Story Editor", "Commercial Ad Video Editor",
                        "Wedding & Event Highlight Editor", "Course & Tutorial Video Editor", "Podcast Video Switcher & Editor",
                        "Real Estate Walkthrough Editor", "Travel Vlog & Drone Editor", "Colorist & DaVinci Resolve Pro",
                        "Gaming & Stream Montage Editor", "Testimonial & Case Study Editor", "Music Video Rhythm Editor",
                        "E-Commerce Product Demo Editor", "Sports & Fitness Reel Editor", "Corporate Townhall Editor",
                        "Multicam Interview Editor", "Subtitle & Burn-In Caption Pro", "Audio-Video Sync Specialist",
                        "Trailer & Teaser Cutter", "Retention-Focused YouTube Editor"
                    ]
                },
                {
                    slug: "motion-graphics",
                    name: "Motion Graphics",
                    icon: "layers",
                    roles: [
                        "After Effects Motion Designer", "SaaS UI Animation Specialist", "Logo Sting & Intro Animator",
                        "Lottie & Web Animation Pro", "Kinetic Typography Designer", "Broadcast Lower-Thirds Pro",
                        "Data & Chart Motion Artist", "Social Ad Motion Graphics Pro", "Title Sequence Designer",
                        "Infographic Motion Animator", "Event LED Wall Motion Artist", "App Store Preview Animator",
                        "HUD & Sci-Fi UI Motion Pro", "Brand Motion System Designer", "Pitch Deck Motion Enhancer",
                        "Twitch & Stream Overlay Animator", "Packaging 3D Spin Animator", "Icon Micro-Interaction Pro",
                        "Explainer Transition Artist", "Template & MOGRT Builder"
                    ]
                },
                {
                    slug: "2d-3d-animation",
                    name: "2D & 3D Animation",
                    icon: "box",
                    roles: [
                        "Blender 3D Product Animator", "2D Character Rigging Animator", "Frame-by-Frame 2D Animator",
                        "Cinema 4D Motion Generalist", "Architectural 3D Flythrough Pro", "Medical & Biotech 3D Animator",
                        "Whiteboard & Doodle Animator", "3D Apparel & Cloth Simulator", "Cartoon Series Animator",
                        "Game Cutscene 3D Animator", "Stop-Motion & Clay Animator", "Unreal Engine Cinematics Pro",
                        "3D Beverage & Liquid Simulator", "Educational Kids 2D Animator", "Isometric 3D Loop Artist",
                        "VR / 360 Video Animator", "Character Lip-Sync Specialist", "VFX & Green Screen Compositor",
                        "3D Lighting & Render Artist", "Storyboard & Animatic Lead"
                    ]
                },
                {
                    slug: "short-form-reels",
                    name: "Short-Form Reels",
                    icon: "smartphone",
                    roles: [
                        "TikTok & Reels Retention Editor", "YouTube Shorts Specialist", "UGC Ad Hook & Cut Editor",
                        "Founder Talking-Head Editor", "Podcast Clipping & Caption Pro", "E-Commerce Viral Reel Editor",
                        "Fitness & Coaching Reel Editor", "Restaurant & Food Reel Editor", "Real Estate Vertical Tour Pro",
                        "Fashion Lookbook Short Editor", "Daily Vertical Content Editor", "B-Roll & Sound FX Reel Pro",
                        "Split-Screen Reaction Editor", "Product Unboxing Short Editor", "Event Recap 60s Reel Editor",
                        "SaaS Quick-Tip Reel Editor", "Travel Vertical Transitions Pro", "Beauty & Skincare Reel Editor",
                        "Tech Review Short-Form Editor", "Batch 30-Reels Monthly Editor"
                    ]
                },
                {
                    slug: "corporate-explainer-video",
                    name: "Corporate & Explainer Video",
                    icon: "monitor",
                    roles: [
                        "SaaS Product Explainer Producer", "Company Culture Video Producer", "Investor Pitch Video Editor",
                        "Onboarding & Training Video Pro", "Executive Keynote Video Editor", "HR Recruitment Video Producer",
                        "Annual Report Video Designer", "Customer Testimonial Producer", "Trade Show Loop Video Pro",
                        "Safety & Compliance Video Pro", "B2B Case Study Video Maker", "Webinar Highlight Reel Editor",
                        "Product Launch Keynote Editor", "Internal Comms Video Specialist", "Nonprofit Impact Story Producer",
                        "Fintech Feature Walkthrough Pro", "Healthcare Patient Guide Video", "Hardware Demo Video Producer",
                        "Multi-Language Corporate Dub", "Full-Service Video Producer"
                    ]
                }
            ],
            faqs: [
                {
                    q: "How should I share raw footage with a video editor?",
                    a: "Use Google Drive, Dropbox, Frame.io, or MASV with organized folders for A-roll, B-roll, brand assets, and music references."
                },
                {
                    q: "What turnaround time is standard for edited videos?",
                    a: "Short-form reels typically take 24–48 hours, while 10-minute YouTube videos or animated explainers take 3–7 business days."
                },
                {
                    q: "Do editors provide licensed music and sound effects?",
                    a: "Many editors include royalty-free tracks from Epidemic Sound, Artlist, or Soundstripe—confirm licensing coverage before publishing."
                },
                {
                    q: "Can I hire a dedicated monthly editor for Reels and Shorts?",
                    a: "Yes. Retainer packages for 15–30 short-form videos per month are one of the most popular ways teams scale video output."
                },
                {
                    q: "What resolution and aspect ratios are delivered?",
                    a: "Editors deliver 16:9 (1080p/4K) for YouTube and web, and 9:16 vertical exports for TikTok, Instagram Reels, and YouTube Shorts."
                },
                {
                    q: "How many revisions are usually included?",
                    a: "Most video projects include 2 rounds of revisions for pacing, captions, color, and audio balance."
                }
            ]
        },
        {
            slug: "ai-services",
            name: "AI Services",
            subtitle: "Practical AI workflows built for real teams.",
            images: [
                "img/jobs/ai-1.jpg",
                "img/jobs/ai-2.jpg"
            ],
            subcategories: [
                {
                    slug: "ai-prompt-engineering",
                    name: "AI Prompt Engineering",
                    icon: "sparkles",
                    roles: [
                        "LLM Prompt Engineer", "System Prompt Architect", "AI Evaluation & Red-Team Pro",
                        "Custom GPT & Gem Builder", "Structured JSON Output Tuner", "Support Bot Prompt Designer",
                        "Sales Outreach Prompt Strategist", "Content Pipeline Prompt Pro", "Legal & Compliance Prompt Pro",
                        "Code-Gen Prompt Specialist", "Multimodal Vision Prompt Pro", "Few-Shot Benchmark Designer",
                        "Tone & Persona Calibration Pro", "Educational Tutor Prompt Dev", "E-Commerce Search Prompt Pro",
                        "Guardrail & Safety Prompt Eng", "Research Synthesis Prompt Pro", "Translation Prompt Optimizer",
                        "SQL-from-Text Prompt Engineer", "Prompt Library Maintainer"
                    ]
                },
                {
                    slug: "llm-integration-chatbots",
                    name: "LLM Integration & Chatbots",
                    icon: "message",
                    roles: [
                        "RAG Chatbot Engineer", "Gemini & OpenAI API Developer", "Customer Support AI Agent Dev",
                        "WhatsApp & Messenger AI Bot", "Slack Internal Knowledge Bot", "Voice AI Receptionist Builder",
                        "LangChain / LlamaIndex Dev", "Vector DB (Pinecone/pgvector)", "Booking & Lead-Qual AI Bot",
                        "E-Commerce Shopping Assistant", "Document Q&A Portal Builder", "Streaming UI Chat Developer",
                        "Multi-Agent Workflow Engineer", "CRM-Connected AI Assistant", "Helpdesk Ticket Triage Bot",
                        "Real Estate Lead AI Agent", "Healthcare Intake AI Bot", "Function-Calling Tooling Dev",
                        "On-Premise Local LLM Integrator", "AI SaaS Feature Developer"
                    ]
                },
                {
                    slug: "machine-learning-ops",
                    name: "Machine Learning Ops",
                    icon: "cpu",
                    roles: [
                        "Fine-Tuning & LoRA Engineer", "MLOps Pipeline Architect", "Computer Vision Engineer",
                        "Time-Series Forecasting Dev", "Recommendation Engine Dev", "OCR & Document Extraction Pro",
                        "Speech-to-Text Pipeline Dev", "Anomaly Detection Engineer", "PyTorch Model Optimizer",
                        "ONNX & Edge Deployment Eng", "GPU Inference Cost Optimizer", "Model Drift & Monitoring Pro",
                        "NLP Classification Engineer", "Churn Prediction Data Scientist", "Dynamic Pricing ML Engineer",
                        "Fraud Detection ML Specialist", "Hugging Face Model Maintainer", "Embedding Search Architect",
                        "Synthetic Data Pipeline Dev", "ML Experimentation Lead"
                    ]
                },
                {
                    slug: "ai-data-annotation",
                    name: "AI Data Annotation",
                    icon: "tag",
                    roles: [
                        "RLHF Response Rater", "Computer Vision Bounding Box Pro", "Audio & Speech Transcriber",
                        "Medical Image Annotator", "Autonomous Driving Labeler", "Multilingual NLP Annotator",
                        "Sentiment & Intent Tagging Pro", "OCR Ground-Truth Verifier", "Code Review RLHF Specialist",
                        "Video Action Segmentation Pro", "3D Point Cloud Labeler", "Document Layout Annotator",
                        "Safety & Toxicity Classifier", "Dataset Quality Auditor", "Annotation Guideline Writer",
                        "Financial Entity Extractor", "E-Commerce Taxonomy Labeler", "Legal Clause Tagging Specialist",
                        "Synthetic Eval Dataset Builder", "Human-in-the-Loop QA Lead"
                    ]
                },
                {
                    slug: "ai-content-workflows",
                    name: "AI Content Workflows",
                    icon: "zap",
                    roles: [
                        "Make.com & Zapier AI Automator", "n8n Self-Hosted AI Builder", "AI Image & Product Staging Pro",
                        "Automated Newsletter Pipeline", "AI Video & Avatar Producer", "SEO Brief Automation Builder",
                        "Meeting Notes & CRM Sync Pro", "Invoice & Receipt AI Parser", "Social Repurposing Automator",
                        "Podcast Show-Notes AI Builder", "Notion & Airtable AI Architect", "Lead Enrichment AI Workflow",
                        "HR Resume Screening Automator", "E-Commerce Alt-Text Automator", "Customer Feedback Summarizer",
                        "Competitor Monitoring AI Bot", "Catalog Translation Automator", "Brand-Safe AI Asset Curator",
                        "No-Code AI Internal Tools Dev", "Operations AI Efficiency Lead"
                    ]
                }
            ],
            faqs: [
                {
                    q: "What AI services deliver the fastest ROI for small businesses?",
                    a: "Customer support RAG chatbots, automated lead qualification, document/invoice extraction, and n8n/Zapier workflow automations typically pay back within weeks."
                },
                {
                    q: "Do I need proprietary data to build an AI assistant?",
                    a: "Not necessarily. Existing FAQs, PDFs, Notion docs, and product catalogs can be indexed into a Retrieval-Augmented Generation (RAG) system without training a custom model."
                },
                {
                    q: "How is data privacy handled in AI integrations?",
                    a: "Production integrations use enterprise API endpoints with zero-data-retention policies, strict access controls, and PII redaction where required."
                },
                {
                    q: "What is the difference between prompt engineering and fine-tuning?",
                    a: "Prompt engineering optimizes instructions and context at runtime (fast and flexible), while fine-tuning adapts model weights on thousands of examples for specialized tasks."
                },
                {
                    q: "Can AI specialists integrate with our existing CRM or Slack?",
                    a: "Yes. Most AI workflow engineers connect directly to HubSpot, Salesforce, Slack, Google Workspace, and PostgreSQL."
                },
                {
                    q: "How do we evaluate AI accuracy before launch?",
                    a: "Specialists build a golden evaluation dataset of real queries and measure accuracy, latency, and hallucination rates before going live."
                }
            ]
        },
        {
            slug: "music-audio",
            name: "Music & Audio",
            subtitle: "Crisp sound for every medium.",
            images: [
                "img/jobs/audio-1.jpg",
                "img/jobs/audio-2.jpg"
            ],
            subcategories: [
                {
                    slug: "audio-mixing-mastering",
                    name: "Audio Mixing & Mastering",
                    icon: "sliders",
                    roles: [
                        "Pop & R&B Mixing Engineer", "Streaming Mastering Specialist", "Indie Rock Mix Engineer",
                        "Hip-Hop & Trap Mix/Master Pro", "Vocal Tuning & Timing Editor", "Live Concert Recording Mixer",
                        "Acoustic & Singer-Songwriter Mix", "EDM & Club Loudness Master Pro", "Stem Mastering Engineer",
                        "Dolby Atmos Spatial Mixer", "YouTube & Broadcast LUFS Pro", "Dialogue Cleanup & De-Noise Pro",
                        "Vinyl & Analog Warmth Master", "Drum Replacement & Tightening", "Film Score Mix Engineer",
                        "Choir & Orchestral Mixer", "Lo-Fi & Chillhop Mix Engineer", "Remastering & Archival Restorer",
                        "Karaoke & Backing Track Mixer", "Session Prep & Stem Organizer"
                    ]
                },
                {
                    slug: "voice-over-narration",
                    name: "Voice Over & Narration",
                    icon: "mic",
                    roles: [
                        "Commercial Brand Voice Actor", "Explainer & SaaS Narrator", "Audiobook Narrator (Fiction)",
                        "E-Learning & Course Voice Pro", "Character & Game Voice Actor", "IVR & Phone Tree Voice Talent",
                        "Bilingual Tagalog/English VO", "Documentary Warm Narrator", "Movie Trailer Deep Voice Pro",
                        "Meditation & Wellness Voice", "Podcast Intro/Outro Announcer", "Animation Dubbing Voice Actor",
                        "Corporate Training Narrator", "Radio & Spotify Ad Voice Pro", "Museum & Audio Tour Guide",
                        "Kids Storytime Voice Talent", "Sports & Hype Announcer", "YouTube Faceless Channel VO",
                        "ASMR & Whisper Voice Artist", "Live Event Voice of God"
                    ]
                },
                {
                    slug: "podcast-production",
                    name: "Podcast Production",
                    icon: "headphones",
                    roles: [
                        "Full-Service Podcast Editor", "Podcast Showrunner & Producer", "Remote Guest Audio Fixer",
                        "Podcast Launch Strategist", "Branded B2B Podcast Producer", "Narrative Documentary Podcaster",
                        "Podcast ID3 & RSS Manager", "Episode Sound Designer", "Multi-Host Sync & Leveler",
                        "Podcast Trailer & Teaser Pro", "Interview Prep & Booking Pro", "Video Podcast Producer",
                        "True Crime Audio Editor", "Daily News Podcast Cutter", "Sponsorship Ad-Insertion Pro",
                        "Room Echo & Plosive Remover", "Podcast Intro Theme Producer", "Live Stream to Podcast Editor",
                        "Transcript & Show Notes Editor", "Network Audio QA Engineer"
                    ]
                },
                {
                    slug: "sound-design",
                    name: "Sound Design",
                    icon: "volume",
                    roles: [
                        "Game SFX & Foley Designer", "UI & App Notification Sound Pro", "Film & Trailer Sound Designer",
                        "VR & Spatial Audio Designer", "Commercial Ad Sound Designer", "Animation & Cartoon SFX Artist",
                        "Horror & Tension Ambience Pro", "Sci-Fi Weapon & Tech SFX Pro", "Automotive & Mechanical Foley",
                        "Product Hardware Sound Designer", "Wwise / FMOD Audio Integrator", "Nature & Field Recording Pro",
                        "Podcast Stinger & Swoosh Pro", "Theater & Stage Cue Designer", "Museum Exhibit Soundscaper",
                        "Mobile Game Loop SFX Artist", "Custom Synth Patch Designer", "ASMR & Sensory Sound Artist",
                        "Brand Sonic Logo Designer", "Interactive Installation Audio"
                    ]
                },
                {
                    slug: "jingles-composition",
                    name: "Jingles & Composition",
                    icon: "music",
                    roles: [
                        "Brand Jingle Composer", "YouTube & Podcast Theme Maker", "Indie Game Soundtrack Composer",
                        "Film & Short Score Composer", "Custom Beat & Instrumental Pro", "Acoustic Guitar Session Player",
                        "Piano & Strings Arranger", "Lo-Fi Background Music Maker", "Corporate Anthem Composer",
                        "TikTok & Ad Hook Songwriter", "Orchestral Mockup Composer", "Wedding Processional Arranger",
                        "Children's Song Producer", "Vocal Harmony & Choir Arranger", "Sheet Music & Lead Sheet Pro",
                        "Custom Hold Music Composer", "Meditation & Ambient Composer", "Trailer Epic Hybrid Composer",
                        "Singer-Songwriter Co-Producer", "Royalty-Free Catalog Composer"
                    ]
                }
            ],
            faqs: [
                {
                    q: "What audio formats should I expect on delivery?",
                    a: "Professionals typically deliver uncompressed 24-bit/48kHz WAV files for production use along with broadcast-ready MP3s."
                },
                {
                    q: "How do I prepare stems for mixing and mastering?",
                    a: "Export all tracks starting from bar 1 (0:00), remove clipping/limiters from the master bus, and label each track clearly."
                },
                {
                    q: "Are commercial usage rights included in voice-over gigs?",
                    a: "Most voice actors separate base recording fees from commercial/broadcast buyouts—always specify where the audio will air."
                },
                {
                    q: "Can a podcast editor fix echoey remote recordings?",
                    a: "Yes. Engineers use spectral repair, de-reverb, and EQ matching to make remote guest mics sound clean and consistent."
                },
                {
                    q: "How long does it take to compose a custom jingle?",
                    a: "A 15–30 second brand jingle with 1–2 revisions usually takes 4–7 business days from brief to final master."
                },
                {
                    q: "What is LUFS loudness normalization?",
                    a: "LUFS measures perceived loudness so your podcast (-16 LUFS) or streaming track (-14 LUFS) plays cleanly without volume jumps."
                }
            ]
        },
        {
            slug: "business",
            name: "Business",
            subtitle: "Keep operations sharp and teams aligned.",
            images: [
                "img/jobs/business-1.jpg",
                "img/jobs/business-2.jpg"
            ],
            subcategories: [
                {
                    slug: "virtual-assistance",
                    name: "Virtual Assistance",
                    icon: "briefcase",
                    roles: [
                        "Executive Virtual Assistant", "Founder Inbox & Calendar EA", "E-Commerce Store Operations VA",
                        "Real Estate Transaction VA", "Travel & Event Logistics VA", "Data Entry & CRM Hygiene VA",
                        "Customer Support Email VA", "Medical Office Admin VA", "Podcast Guest Booking VA",
                        "Research & Lead List VA", "Social Inbox & DM Assistant", "Notion Workspace Organizer",
                        "Shopify Order & Returns VA", "Legal Intake & Scheduling VA", "Personal Concierge VA",
                        "Bilingual Client Support VA", "Vendor & Supplier Coordinator", "Spreadsheet & Reporting VA",
                        "Community Moderation VA", "Part-Time Operations Assistant"
                    ]
                },
                {
                    slug: "project-management",
                    name: "Project Management",
                    icon: "trello",
                    roles: [
                        "Technical Project Manager", "Agile Scrum Master", "Creative Agency Producer",
                        "Construction & Fit-Out PM", "SaaS Implementation Manager", "Asana & ClickUp Workflow Lead",
                        "Product Launch Coordinator", "E-Commerce Migration PM", "Event & Conference Producer",
                        "Client Onboarding Manager", "Remote Team Operations PM", "Enterprise Program Manager",
                        "Jira & Linear Sprint Lead", "Marketing Campaign PM", "Supply Chain Rollout PM",
                        "ERP & CRM Rollout Manager", "Nonprofit Grant Project Lead", "Video Production Coordinator",
                        "QA & Release Manager", "Fractional Chief of Staff"
                    ]
                },
                {
                    slug: "financial-bookkeeping",
                    name: "Financial & Bookkeeping",
                    icon: "dollar",
                    roles: [
                        "QuickBooks Online Bookkeeper", "Xero Monthly Reconciliation Pro", "Fractional Startup CFO",
                        "E-Commerce & Shopify Accountant", "Accounts Payable / Receivable", "Financial Model & Pitch Pro",
                        "Payroll & Benefits Specialist", "Tax Prep & Compliance Assistant", "SaaS Metrics & ARR Analyst",
                        "Cash Flow Forecasting Analyst", "Audit Readiness Bookkeeper", "Real Estate Portfolio Accountant",
                        "Nonprofit Fund Accountant", "Inventory & COGS Analyst", "Stripe & Payout Reconciler",
                        "Budgeting & Variance Analyst", "Crypto & Web3 Bookkeeper", "Vendor Invoice Auditor",
                        "Unit Economics Analyst", "Grant Budget Compliance Pro"
                    ]
                },
                {
                    slug: "hr-recruiting",
                    name: "HR & Recruiting",
                    icon: "users",
                    roles: [
                        "Technical Talent Sourcer", "Full-Cycle Recruiter", "People Ops & HR Generalist",
                        "Employee Onboarding Specialist", "HR Policy & Handbook Writer", "Compensation & Benefits Analyst",
                        "Remote Culture & Engagement", "Executive Search Researcher", "ATS & Greenhouse Admin",
                        "Campus & Internship Recruiter", "Performance Review Designer", "Creative & Design Recruiter",
                        "Payroll & Compliance HR Lead", "Training & L&D Coordinator", "Employer Branding Specialist",
                        "Diversity & Inclusion Advisor", "Contract-to-Hire Coordinator", "Exit Interview & Retention Pro",
                        "Global EOR & Contractor Ops", "Fractional Head of People"
                    ]
                },
                {
                    slug: "operations-strategy",
                    name: "Operations & Strategy",
                    icon: "compass",
                    roles: [
                        "Business Operations Manager", "SOP & Process Documentation Pro", "Go-To-Market (GTM) Strategist",
                        "Customer Success Operations", "Supply Chain & Logistics Pro", "Pricing & Packaging Strategist",
                        "Market Entry Research Analyst", "Vendor & Procurement Lead", "Franchise Operations Advisor",
                        "Revenue Operations (RevOps) Pro", "KPI Dashboard & BI Analyst", "Partnership & BD Strategist",
                        "SaaS Churn Reduction Lead", "Retail Store Operations Lead", "Hospitality & Cafe Ops Advisor",
                        "M&A Due Diligence Analyst", "Board Deck & Strategy Advisor", "Quality Assurance Ops Lead",
                        "Inventory Demand Planner", "Scalable Systems Architect"
                    ]
                }
            ],
            faqs: [
                {
                    q: "How quickly can a Virtual Assistant or Operations hire start?",
                    a: "Most VAs and operations specialists can onboard within 2–5 days once you share tool access and standard operating procedures."
                },
                {
                    q: "What tools do CluckIn business professionals commonly use?",
                    a: "They are experienced in Google Workspace, Microsoft 365, Notion, Slack, Asana, ClickUp, HubSpot, QuickBooks, and Xero."
                },
                {
                    q: "Can I hire part-time bookkeeping or fractional CFO support?",
                    a: "Yes. Many growing companies start with 5–15 hours per month for monthly closes, reconciliations, and cash flow forecasting."
                },
                {
                    q: "How do I protect sensitive company data with remote hires?",
                    a: "Use role-based permissions, password managers (1Password/Bitwarden) rather than plain-text credentials, and standard NDAs."
                },
                {
                    q: "What is the difference between a Project Manager and an Executive Assistant?",
                    a: "An Executive Assistant manages calendars, inboxes, and admin coordination; a Project Manager owns timelines, cross-team deliverables, and milestone execution."
                },
                {
                    q: "Can CluckIn help us scale from one hire to a full team?",
                    a: "Yes. Your Company Dashboard lets you manage multiple active job posts, shortlist applicants, and track hiring stages in one place."
                }
            ]
        }
    ];

    const COMPANIES = [
        "PixelCraft Studios", "Kreativ Labs", "Northstar Digital", "Studio Form",
        "Orbit Collective", "Manila Creative Co.", "Verve & Co.", "Brightline Tech",
        "HarborWorks", "Loom & Ledger", "Apex Venture Studio", "Sunnyside Media"
    ];

    const LOCATIONS = [
        "Makati · Hybrid", "BGC · On-Site", "Remote · PH", "Remote · Global",
        "Quezon City · Hybrid", "Cebu · Remote", "Ortigas · Hybrid", "Manila · Full Remote"
    ];

    const TYPES = ["Full-Time", "Part-Time", "Freelance", "Contract"];

    const PAY_RATES = [
        "₱45,000 – ₱60,000 / mo",
        "₱55,000 – ₱80,000 / mo",
        "$1,200 – $1,800 / mo",
        "₱500 – ₱800 / hr",
        "₱35,000 – ₱50,000 / mo",
        "$1,800 – $2,600 / mo",
        "₱700 – ₱1,200 / hr",
        "Competitive Salary"
    ];

    const POSTED_TIMES = ["Today", "1d ago", "2d ago", "3d ago", "4d ago", "5d ago", "1w ago"];

    function buildJobsForCategory(cat) {
        const jobs = [];
        cat.subcategories.forEach((sub, subIdx) => {
            sub.roles.forEach((roleTitle, roleIdx) => {
                const seed = subIdx * 20 + roleIdx;
                const image = cat.images[seed % cat.images.length];
                const company = COMPANIES[(seed + cat.name.length) % COMPANIES.length];
                const location = LOCATIONS[(seed * 3 + subIdx) % LOCATIONS.length];
                const type = TYPES[(seed + roleIdx) % TYPES.length];
                const pay = PAY_RATES[(seed + subIdx * 2) % PAY_RATES.length];
                const posted = POSTED_TIMES[seed % POSTED_TIMES.length];

                jobs.push({
                    id: `${cat.slug}-${sub.slug}-${roleIdx + 1}`,
                    title: roleTitle,
                    categorySlug: cat.slug,
                    categoryName: cat.name,
                    subcategorySlug: sub.slug,
                    subcategoryName: sub.name,
                    company,
                    posted,
                    pay,
                    location,
                    type,
                    image
                });
            });
        });
        return jobs;
    }

    const ALL_JOBS = {};
    CATEGORIES.forEach((cat) => {
        ALL_JOBS[cat.slug] = buildJobsForCategory(cat);
    });

    function getCategoryBySlug(slug) {
        return CATEGORIES.find((c) => c.slug === slug) || CATEGORIES[0];
    }

    function getJobsByCategory(slug) {
        return ALL_JOBS[slug] || ALL_JOBS[CATEGORIES[0].slug];
    }

    global.CluckInData = {
        CATEGORIES,
        ALL_JOBS,
        getCategoryBySlug,
        getJobsByCategory
    };
})(window);
