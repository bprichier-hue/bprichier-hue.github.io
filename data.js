/* Brian Richier: portfolio content and printable résumé. */
window.HOPE_DATA = {
  schema_version: 2,
  meta: {
    name: "Brian Richier",
    headline: "Program Manager, Product & Business Operations",
    og_description: "Brian Richier helped cut service launch times from 12–14 weeks to six. His portfolio includes work in technology, healthcare, and film production.",
    summary_short: "Brian Richier helped cut service launch times from 12–14 weeks to six. His portfolio includes work in technology, healthcare, and film production.",
    site_url: "https://bprichier-hue.github.io/",
    share_url: "https://bprichier-hue.github.io/",
    target_company: null,
    generation_date: "2026-12-14",
    confidence: {
      experience: { pct: 95, band: "high" },
      skills: { pct: 90, band: "high" },
      education: { pct: 96, band: "high" },
      certifications: { pct: 90, band: "high" }
    }
  },
  identity: {
    photo: "brian-richier.png",
    location: "Los Angeles Metropolitan Area",
    email: "bprichier@gmail.com",
    summary: "I manage product launches and software rollouts. On a four-person team, I helped cut the time to launch a consulting service from 12–14 weeks to six.\n\nI’ve spent more than 10 years in operations. Before moving into tech, I redesigned customer onboarding in healthcare and spent four years running wardrobe on film and TV sets.",
    links: [{ kind: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/brian-richier", resume: true }],
    stats: { skills: 18, roles: 6, contributions: 17 }
  },
  overview: {
    show: true,
    headline_stats: [
      { icon: "schedule", value: "50%", label: "less time to publish a new entry in the AI library" },
      { icon: "rocket_launch", value: "6 weeks", label: "to launch a consulting service, down from 12–14" },
      { icon: "groups", value: "84", label: "organizations where I led software rollouts" },
      {
        icon: "sentiment_satisfied",
        value: "22%",
        label: "rise in customer satisfaction after I redesigned onboarding"
      }
    ],
    interests: [
      "basketball, football & soccer",
      "boxing & WWE",
      "live concerts",
      "gaming (Xbox/PS5)",
      "fashion",
      "emerging tech"
    ]
  },
  experience: [
    {
      id: "microsoft-frontier-insights",
      role_title: "Business Program Manager, Frontier AI Transformation",
      company: "Microsoft",
      company_domain: "microsoft.com",
      company_initial: "M",
      dates: "Jul 2026 – Present",
      is_current: true,
      contribution_count: 2,
      kpis: { ic: 1, lead: 1, metric: 1 },
      groups: [
        {
          kind: "ic",
          contributions: [
            {
              num: 1,
              action: "I wrote a 10-year forecast covering four ways customer support could change.",
              impact: "For each scenario, I listed early signs to watch for and decisions leaders could make in the next 90 days.",
              skills: [
                { name: "Executive Communication", category: "interpersonal" },
                { name: "Program Management", category: "domain" }
              ]
            }
          ]
        },
        {
          kind: "lead",
          contributions: [
            {
              num: 2,
              action: "I organized our research by topic and set up a review process for new entries.",
              impact: "Colleagues could find another team’s research in under a minute.",
              skills: [{ name: "Knowledge Management", category: "domain" }, { name: "Process Design", category: "domain" }],
              metric: { value: "<1 min", direction: "achieved", subject: "to find research" }
            }
          ]
        }
      ]
    },
    {
      id: "microsoft-ai-business-solutions",
      role_title: "Program Manager, AI Operations",
      company: "Microsoft",
      company_domain: "microsoft.com",
      company_initial: "M",
      dates: "Jul 2025 – Present",
      is_current: true,
      contribution_count: 4,
      kpis: { ic: 2, lead: 2, metric: 2 },
      groups: [
        {
          kind: "ic",
          contributions: [
            {
              num: 1,
              action: "I built a research assistant for sales and technical teams. It compares answers from several AI models and asks the user to check the result. That review caught a story credited to the wrong company before it went into a client presentation.",
              impact: "Estimated research time saved: 5–10 hours per person each week.",
              skills: [
                { name: "AI Assistant Development", category: "domain" },
                { name: "AI Quality & Oversight", category: "domain" }
              ],
              metric: { value: "5–10 hours", direction: "achieved", subject: "estimated weekly savings per user" }
            },
            {
              num: 2,
              action: "I built a second assistant to prepare daily briefings, sort email, and track tasks.",
              impact: "It waits for approval before taking action.",
              skills: [{ name: "Workflow Automation", category: "domain" }, { name: "AI Quality & Oversight", category: "domain" }]
            }
          ]
        },
        {
          kind: "lead",
          contributions: [
            {
              num: 3,
              action: "More than 5,000 employees use a library of 200+ examples of AI at work. I changed how teams submit and publish entries.",
              impact: "Time from submission to publication fell by 50%.",
              skills: [{ name: "Process Design", category: "domain" }, { name: "Knowledge Management", category: "domain" }],
              metric: { value: "50%", direction: "down", subject: "less time to publish" }
            },
            {
              num: 4,
              action: "I designed a way to compare how often teams use AI with changes in productivity and business results.",
              impact: "Executives use the comparison to decide which tasks to automate.",
              skills: [{ name: "AI Adoption", category: "domain" }, { name: "Executive Communication", category: "interpersonal" }]
            }
          ]
        }
      ]
    },
    {
      id: "microsoft-product-ops-csa",
      role_title: "Product Operations Manager, Custom AI Solutions",
      company: "Microsoft",
      company_domain: "microsoft.com",
      company_initial: "M",
      dates: "Feb 2024 – Jul 2025",
      is_current: false,
      contribution_count: 4,
      kpis: { ic: 2, lead: 2, metric: 2 },
      groups: [
        {
          kind: "ic",
          contributions: [
            {
              num: 1,
              action: "Our four-person team cut the time to develop and publish a consulting service from 12–14 weeks to six.",
              impact: "I then took a new service from kickoff to launch in under six weeks.",
              skills: [{ name: "Service Design & Launches", category: "domain" }, { name: "Process Design", category: "domain" }],
              metric: { value: "6 weeks", direction: "down", subject: "to launch" }
            },
            {
              num: 2,
              action: "I built quarterly revenue forecasts with sales and delivery teams. Based on the numbers, I recommended pausing some new services to focus on existing customers.",
              impact: "Leadership adopted two other recommendations: add consultants to free up architects’ time and change what the service included.",
              skills: [
                { name: "Revenue Forecasting", category: "methods" },
                { name: "Product Portfolio Management", category: "domain" }
              ]
            }
          ]
        },
        {
          kind: "lead",
          contributions: [
            {
              num: 3,
              action: "I helped 10 of 12 customers move an AI tool from a pilot into regular use.",
              impact: "License activation rose from 62% to 91%. Three months later, 78% of users were still active.",
              skills: [{ name: "AI Adoption", category: "domain" }, { name: "Change Management", category: "methods" }],
              metric: { value: "91%", direction: "up", subject: "activation" }
            },
            {
              num: 4,
              action: "Attendance at live training was low in the Asia-Pacific region.",
              impact: "I switched to recorded sessions tailored to those teams.",
              skills: [
                { name: "Training Design", category: "interpersonal" },
                { name: "Leading Across Teams", category: "interpersonal" }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "microsoft-solution-strategy",
      role_title: "Solutions Manager, Change Management",
      company: "Microsoft",
      company_domain: "microsoft.com",
      company_initial: "M",
      dates: "Sep 2020 – Feb 2024",
      is_current: false,
      contribution_count: 3,
      kpis: { ic: 1, lead: 2, metric: 2 },
      groups: [
        {
          kind: "ic",
          contributions: [
            {
              num: 1,
              action: "I combined two services that covered much of the same work.",
              impact: "Customers and consultants now had one proposal, one contract, and one staffing plan.",
              skills: [{ name: "Service Design & Launches", category: "domain" }, { name: "Process Design", category: "domain" }]
            }
          ]
        },
        {
          kind: "lead",
          contributions: [
            {
              num: 2,
              action: "I led software rollouts for 84 organizations averaging 15,000 employees each.",
              impact: "I planned each launch, designed employee training and support, and wrote guides for managers and executives.",
              skills: [{ name: "Change Management", category: "methods" }, { name: "Training Design", category: "interpersonal" }],
              metric: { value: "84", direction: "achieved", subject: "organizations supported" }
            },
            {
              num: 3,
              action: "I designed a service to help employees switch workplace software during mergers and acquisitions.",
              impact: "Our teams included the service in over 80% of deals for that software involving a Fortune 500 merger or acquisition.",
              skills: [{ name: "Service Design & Launches", category: "domain" }, { name: "Change Management", category: "methods" }],
              metric: { value: "80%+", direction: "achieved", subject: "of qualifying deals" }
            }
          ]
        }
      ]
    },
    {
      id: "freelance-wardrobe-stylist",
      role_title: "Wardrobe Stylist",
      company: "Self-Employed",
      company_domain: null,
      company_initial: "S",
      dates: "Apr 2016 – Mar 2020",
      is_current: false,
      contribution_count: 2,
      kpis: { ic: 1, lead: 1, metric: 1 },
      groups: [
        {
          kind: "ic",
          contributions: [
            {
              num: 1,
              action: "I negotiated clothing donations from boutiques and national retailers.",
              impact: "The donations added more than 200 pieces to our wardrobe and cut expenses by 10%.",
              skills: [{ name: "Leading Across Teams", category: "interpersonal" }],
              metric: { value: "10%", direction: "down", subject: "lower expenses" }
            }
          ]
        },
        {
          kind: "lead",
          contributions: [
            {
              num: 2,
              action: "I ran wardrobe on film and TV sets, including The Intruder and The House Next Door.",
              impact: "I managed the budget, negotiated with vendors, and handled client requests on a fixed shooting schedule.",
              skills: [
                { name: "Program Management", category: "domain" },
                { name: "Leading Across Teams", category: "interpersonal" }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "kaiser-permanente-regional-ops",
      role_title: "Regional Representative",
      company: "Kaiser Permanente",
      company_domain: "kaiserpermanente.org",
      logo: "kaiser-permanente.png",
      company_initial: "K",
      dates: "Nov 2014 – Dec 2019",
      is_current: false,
      contribution_count: 2,
      kpis: { ic: 2, lead: 0, metric: 1 },
      groups: [
        {
          kind: "ic",
          contributions: [
            {
              num: 1,
              action: "I redesigned customer onboarding and automated parts of the process.",
              impact: "Customer satisfaction scores rose 22%.",
              skills: [{ name: "Process Design", category: "domain" }, { name: "Workflow Automation", category: "domain" }],
              metric: { value: "22%", direction: "up", subject: "higher customer satisfaction" }
            },
            {
              num: 2,
              action: "I used SQL and spreadsheets to analyze regional service data.",
              impact: "The analysis showed where staff couldn’t keep up with customer demand.",
              skills: [{ name: "Spreadsheets & SQL", category: "tools" }]
            }
          ]
        }
      ]
    }
  ],
  projects: [
    {
      id: "product-updates",
      name: "Product updates for a digital health company",
      initial: "P",
      tagline: "One record per release",
      dates: "Aug 2026",
      description: "Details about a single release often appeared in several places. I built a prototype that collects them in one record and automatically sends each team the changes that affect its work.",
      impact: "A digital health company with more than 30 employees now uses the prototype for product updates.",
      skills: [
        { name: "Testing & Product Releases", category: "methods" },
        { name: "Workflow Automation", category: "domain" }
      ]
    }
  ],
  skills: {
    order: [
      "Operations & Strategy",
      "Change & Planning",
      "AI & Automation",
      "Data & Reporting",
      "Leadership & Collaboration"
    ],
    categories: {
      "Operations & Strategy": {
        category: "domain",
        items: [
          { name: "Program Management", level: 4, years: 6 },
          { name: "Service Design & Launches", level: 4, years: 6 },
          { name: "Process Design", level: 3, years: 3 },
          { name: "Product Portfolio Management", level: 4, years: 4 },
          { name: "Knowledge Management", level: 4, years: 5 }
        ]
      },
      "Change & Planning": {
        category: "methods",
        items: [
          { name: "Change Management", level: 4, years: 5 },
          { name: "Audit Preparation", level: 3, years: 3 },
          { name: "Testing & Product Releases", level: 3, years: 3 },
          { name: "Revenue Forecasting", level: 3, years: 4 }
        ]
      },
      "AI & Automation": {
        category: "domain",
        items: [
          { name: "AI Assistant Development", level: 4, years: 2 },
          { name: "AI Adoption", level: 4, years: 3 },
          { name: "AI Quality & Oversight", level: 3, years: 2 },
          { name: "Workflow Automation", level: 3, years: 3 }
        ]
      },
      "Data & Reporting": {
        category: "tools",
        items: [{ name: "Data Visualization", level: 2, years: 3 }, { name: "Spreadsheets & SQL", level: 3, years: 8 }]
      },
      "Leadership & Collaboration": {
        category: "interpersonal",
        items: [
          { name: "Leading Across Teams", level: 4, years: 6 },
          { name: "Executive Communication", level: 4, years: 6 },
          { name: "Training Design", level: 4, years: 5 }
        ]
      }
    }
  },
  education: [
    {
      id: "cal-poly-pomona-mba",
      degree_line: "Master of Business Administration (MBA)",
      institution: "California State Polytechnic University–Pomona",
      institution_domain: "cpp.edu",
      institution_initial: "C",
      dates: "2018 – 2020"
    },
    {
      id: "csusb-marketing",
      degree_line: "Bachelor of Arts, Business Marketing",
      institution: "California State University–San Bernardino",
      institution_domain: "csusb.edu",
      institution_initial: "C",
      dates: "2016 – Jun 2018"
    },
    {
      id: "chaffey-college-business",
      degree_line: "Associate's Degree, Business Administration and Technology",
      institution: "Chaffey College",
      institution_domain: "chaffey.edu",
      institution_initial: "C",
      dates: "2013 – 2016"
    }
  ],
  certifications: [
    {
      id: "ai-transformation-leader",
      name: "AI Transformation Leader",
      issuer: "Microsoft",
      issuer_domain: "microsoft.com",
      issuer_initial: "M",
      date: "2026"
    },
    {
      id: "prosci-change-practitioner",
      name: "Prosci® Certified Change Practitioner",
      issuer: "Prosci",
      issuer_domain: "prosci.com",
      issuer_initial: "P",
      date: null
    }
  ],
  resume: {
    contact_line_parts: {
      location: "Los Angeles Metropolitan Area",
      email: "bprichier@gmail.com",
      phone: "+1 (951) 807-6466",
      links: [{ label: "LinkedIn", url: "https://www.linkedin.com/in/brian-richier" }]
    },
    summary: "Program manager with 10+ years in operations across technology, healthcare, and entertainment. Led software rollouts for 84 organizations and helped cut the time to launch a consulting service from 12–14 weeks to six.",
    experience: [
      {
        role_title: "Business Program Manager, Frontier AI Transformation",
        company: "Microsoft",
        dates: "Jul 2026 – Present",
        bullets: [
          {
            text: "Wrote a 10-year customer support forecast with four scenarios and decisions for",
            tag: "the next 90 days."
          }
        ]
      },
      {
        role_title: "Program Manager, AI Operations",
        company: "Microsoft",
        dates: "Jul 2025 – Present",
        bullets: [
          {
            text: "Redesigned how teams submit and publish examples for a library used by 5,000+ employees,",
            tag: "cutting turnaround time by 50%."
          },
          {
            text: "Built a research assistant with human review that saves each user an estimated",
            tag: "5–10 hours a week."
          }
        ]
      },
      {
        role_title: "Product Operations Manager, Custom AI Solutions",
        company: "Microsoft",
        dates: "Feb 2024 – Jul 2025",
        bullets: [
          { text: "Worked on a four-person team that cut service development time from", tag: "12–14 weeks to 6." },
          {
            text: "Helped 10 of 12 customers move beyond a pilot. License activation rose from",
            tag: "62% to 91%."
          }
        ]
      },
      {
        role_title: "Solutions Manager, Change Management",
        company: "Microsoft",
        dates: "Sep 2020 – Feb 2024",
        bullets: [
          {
            text: "Planned software launches, employee training, and support for",
            tag: "84 organizations averaging 15,000 employees."
          }
        ]
      },
      {
        role_title: "Wardrobe Stylist",
        company: "Self-Employed",
        dates: "Apr 2016 – Mar 2020",
        bullets: [
          {
            text: "Managed wardrobe budgets, vendors, and on-set deadlines. Negotiated donations that",
            tag: "cut expenses by 10%."
          }
        ]
      },
      {
        role_title: "Regional Representative",
        company: "Kaiser Permanente",
        dates: "Nov 2014 – Dec 2019",
        bullets: [
          {
            text: "Redesigned and automated parts of customer onboarding, raising customer satisfaction scores by",
            tag: "22%."
          }
        ]
      }
    ],
    education: [
      {
        degree_line: "Master of Business Administration (MBA)",
        institution: "California State Polytechnic University–Pomona",
        dates: "2018 – 2020"
      },
      {
        degree_line: "Bachelor of Arts, Business Marketing",
        institution: "California State University–San Bernardino",
        dates: "2016 – Jun 2018"
      },
      {
        degree_line: "Associate's Degree, Business Administration and Technology",
        institution: "Chaffey College",
        dates: "2013 – 2016"
      }
    ],
    skills_line: "Program management, process improvement, service launches, change management, revenue forecasting, workflow automation, AI adoption, training design, data analysis, SQL"
  },
  timeline: [
    {
      id: "product-updates",
      type: "project",
      date_start: "2026-08",
      date_end: "2026-08",
      label: "Product release notifications",
      org: "Digital health",
      domain: null,
      metric: "One record per launch",
      skills: ["Testing & Product Releases", "Workflow Automation"],
      pane: "projects",
      anchor: "tl-product-updates",
      featured: true
    },
    {
      id: "microsoft-frontier-insights",
      type: "experience",
      date_start: "2026-07",
      date_end: null,
      label: "Customer support forecast",
      org: "Microsoft",
      domain: "microsoft.com",
      metric: "10-year outlook",
      skills: ["Executive Communication", "Program Management"],
      pane: "experience",
      anchor: "tl-microsoft-frontier-insights",
      featured: false
    },
    {
      id: "microsoft-ai-business-solutions",
      type: "experience",
      date_start: "2025-07",
      date_end: null,
      label: "AI library: 50% less time to publish",
      org: "Microsoft",
      domain: "microsoft.com",
      metric: "5,000+ employees used the library",
      skills: ["AI Assistant Development", "AI Quality & Oversight"],
      pane: "experience",
      anchor: "tl-microsoft-ai-business-solutions",
      featured: true
    },
    {
      id: "microsoft-product-ops-csa",
      type: "experience",
      date_start: "2024-02",
      date_end: "2025-07",
      label: "Consulting service launches",
      org: "Microsoft",
      domain: "microsoft.com",
      metric: "12–14 weeks down to 6",
      skills: ["Service Design & Launches", "Process Design"],
      pane: "experience",
      anchor: "tl-microsoft-product-ops-csa",
      featured: false
    },
    {
      id: "microsoft-solution-strategy",
      type: "experience",
      date_start: "2020-09",
      date_end: "2024-02",
      label: "Software rollouts and training",
      org: "Microsoft",
      domain: "microsoft.com",
      metric: "84 organizations",
      skills: ["Service Design & Launches", "Process Design"],
      pane: "experience",
      anchor: "tl-microsoft-solution-strategy",
      featured: false
    },
    {
      id: "cal-poly-pomona-mba",
      type: "education",
      date_start: "2018-01",
      date_end: "2020-12",
      label: "MBA @ Cal Poly Pomona",
      org: "California State Polytechnic University–Pomona",
      domain: "cpp.edu",
      metric: null,
      skills: [],
      pane: "education",
      anchor: "tl-cal-poly-pomona-mba"
    },
    {
      id: "kaiser-permanente-regional-ops",
      type: "experience",
      date_start: "2014-11",
      date_end: "2019-12",
      label: "New customer onboarding",
      org: "Kaiser Permanente",
      domain: "kaiserpermanente.org",
      logo: "kaiser-mark.png",
      metric: "Customer satisfaction rose 22%",
      skills: ["Process Design", "Workflow Automation"],
      pane: "experience",
      anchor: "tl-kaiser-permanente-regional-ops",
      featured: true
    },
    {
      id: "freelance-wardrobe-stylist",
      type: "experience",
      date_start: "2016-04",
      date_end: "2020-03",
      label: "Wardrobe for The Intruder and The House Next Door",
      org: "Self-Employed",
      domain: null,
      metric: "Film and television production",
      skills: ["Leading Across Teams"],
      pane: "experience",
      anchor: "tl-freelance-wardrobe-stylist",
      featured: true
    },
    {
      id: "csusb-marketing",
      type: "education",
      date_start: "2016-01",
      date_end: "2018-06",
      label: "B.A. in Business Marketing",
      org: "California State University–San Bernardino",
      domain: "csusb.edu",
      metric: null,
      skills: [],
      pane: "education",
      anchor: "tl-csusb-marketing"
    },
    {
      id: "chaffey-college-business",
      type: "education",
      date_start: "2013-01",
      date_end: "2016-01",
      label: "A.A. Business Admin & Tech @ Chaffey College",
      org: "Chaffey College",
      domain: "chaffey.edu",
      metric: null,
      skills: [],
      pane: "education",
      anchor: "tl-chaffey-college-business"
    }
  ],
  traveler: "rocket",
  social: [
    {
      platform: "linkedin",
      url: "https://www.linkedin.com/pulse/what-enterprise-ai-adoption-actually-looks-like-brian-richier-mba-q3sqc/",
      title: "What Enterprise AI Adoption Actually Looks Like",
      caption: "What happens after an AI pilot ends, and why some teams stop using the tool.",
      pinned: true
    }
  ]
};
