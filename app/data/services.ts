export type Package = { name: string; usd: number; from?: boolean; summary: string; features: string[]; popular?: boolean };
export type Service = { slug: string; title: string; quoteName: string; intro: string; includes: string[]; packages: Package[] };

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web development",
    quoteName: "Web Development",
    intro: "Websites and web apps, from a five-page business site to a system your staff log in to.",
    includes: ["Design and build from scratch","Phone-first layouts","Speed and search setup","Sign-in, dashboards and databases","Mobile money and card payments","Security built in, then checked"],
    packages: [
      {
        name: "Starter Website",
        usd: 500,
        summary: "Perfect for small businesses and personal brands",
        features: [
          "5-page responsive website",
          "Mobile-optimized design",
          "Basic SEO setup",
          "Contact form integration",
          "1 month support",
          "Free hosting setup"
        ]
      },
      {
        name: "Business Website",
        usd: 1200,
        summary: "Ideal for growing businesses and e-commerce",
        features: [
          "10-page responsive website",
          "E-commerce functionality",
          "Advanced SEO optimization",
          "Payment gateway integration",
          "Admin dashboard",
          "3 months support",
          "Free hosting & domain setup",
          "Google Analytics integration"
        ],
        popular: true
      },
      {
        name: "Enterprise Solution",
        usd: 2500,
        summary: "Custom solutions for large businesses",
        features: [
          "Unlimited pages",
          "Custom web application",
          "Advanced database integration",
          "API development",
          "User authentication system",
          "6 months support",
          "Performance optimization",
          "Security audit included"
        ]
      }
    ]
  },
  {
    slug: "mobile-apps",
    title: "Mobile apps",
    quoteName: "Mobile App Development",
    intro: "Android and iPhone apps from one codebase, taken all the way to the store.",
    includes: ["Android and iPhone from one codebase","Interface design","Maps and live location","Push notifications","Mobile money and card payments","Google Play and App Store release"],
    packages: [
      {
        name: "Basic App",
        usd: 1200,
        summary: "Simple mobile app for small businesses",
        features: [
          "Cross-platform development",
          "5-7 screens/pages",
          "Basic UI/UX design",
          "User authentication",
          "Push notifications",
          "App store submission",
          "3 months support",
          "Basic analytics"
        ]
      },
      {
        name: "Business App",
        usd: 2500,
        summary: "Feature-rich app for growing businesses",
        features: [
          "Native iOS & Android apps",
          "10-15 screens/pages",
          "Custom UI/UX design",
          "User profiles & authentication",
          "Payment gateway integration",
          "Push notifications & chat",
          "Admin dashboard",
          "6 months support",
          "Advanced analytics",
          "App store optimization"
        ],
        popular: true
      },
      {
        name: "Enterprise App",
        usd: 5000,
        from: true,
        summary: "Complex enterprise-grade solution",
        features: [
          "Custom native development",
          "Unlimited screens/features",
          "Advanced UI/UX design",
          "Multi-user system",
          "Complex integrations",
          "Real-time features",
          "Advanced security",
          "12 months support",
          "Performance optimization",
          "Dedicated project manager"
        ]
      }
    ]
  },
  {
    slug: "graphic-design",
    title: "Graphic design",
    quoteName: "Graphic Design",
    intro: "Logos, brand identity, flyers and social graphics that look like one business.",
    includes: ["Logos and brand identity","Flyers, posters and print","Social media graphics","Brand guidelines","Presentations and adverts","Custom illustration"],
    packages: [
      {
        name: "Logo Package",
        usd: 150,
        summary: "Perfect for new businesses and startups",
        features: [
          "3 logo concepts",
          "2 revisions included",
          "High-resolution files",
          "Vector formats (AI, EPS)",
          "PNG & JPG formats",
          "Basic brand guidelines"
        ]
      },
      {
        name: "Brand Identity",
        usd: 400,
        summary: "Complete brand identity solution",
        features: [
          "Logo design + variations",
          "Business card design",
          "Letterhead design",
          "Brand color palette",
          "Typography selection",
          "Comprehensive brand guidelines",
          "Social media templates",
          "Unlimited revisions"
        ],
        popular: true
      },
      {
        name: "Marketing Suite",
        usd: 800,
        summary: "Full marketing design package",
        features: [
          "Complete brand identity",
          "Website graphics package",
          "Social media templates (20+)",
          "Print marketing materials",
          "Email signature design",
          "Presentation template",
          "6 months design support",
          "Priority customer service"
        ]
      }
    ]
  },
  {
    slug: "video-editing",
    title: "Video editing",
    quoteName: "Video Editing",
    intro: "Explainers, promos and vertical social videos, with captions and motion graphics.",
    includes: ["Promotional videos","Vertical video for TikTok, Reels and Shorts","Product demos and app walkthroughs","Motion graphics and captions","Colour correction","Audio clean-up"],
    packages: [
      {
        name: "Basic Edit",
        usd: 200,
        summary: "Perfect for simple video projects",
        features: [
          "Up to 5 minutes final video",
          "Basic cuts and transitions",
          "Color correction",
          "Audio cleanup",
          "Title graphics",
          "2 revisions included",
          "HD 1080p export",
          "3-day turnaround"
        ]
      },
      {
        name: "Professional Edit",
        usd: 500,
        summary: "Comprehensive video editing solution",
        features: [
          "Up to 10 minutes final video",
          "Advanced editing techniques",
          "Motion graphics & animations",
          "Professional color grading",
          "Audio mixing & enhancement",
          "Custom intro/outro",
          "Unlimited revisions",
          "4K export available",
          "5-day turnaround",
          "Social media versions"
        ],
        popular: true
      },
      {
        name: "Premium Production",
        usd: 1000,
        from: true,
        summary: "Full-scale video production",
        features: [
          "Unlimited video length",
          "Complex motion graphics",
          "Advanced visual effects",
          "Professional sound design",
          "Multiple format exports",
          "Dedicated project manager",
          "Rush delivery available",
          "Source files included",
          "Extended support",
          "Commercial licensing"
        ]
      }
    ]
  },
  {
    slug: "social-media",
    title: "Social media",
    quoteName: "Social Media Management",
    intro: "Planning, posts and replies, with a report you can read.",
    includes: ["Content plan and calendar","Posts, graphics and short video","Replies and community care","Paid campaigns","Hashtag and trend research","Monthly report"],
    packages: [
      {
        name: "Starter Package",
        usd: 300,
        summary: "Perfect for small businesses getting started",
        features: [
          "2 social media platforms",
          "10 posts per month",
          "Basic graphic design",
          "Hashtag research",
          "Monthly analytics report",
          "Community management (2hrs/week)",
          "Content calendar",
          "Email support"
        ]
      },
      {
        name: "Growth Package",
        usd: 600,
        summary: "Ideal for growing businesses",
        features: [
          "4 social media platforms",
          "20 posts per month",
          "Custom graphic design",
          "Video content creation",
          "Advanced hashtag strategy",
          "Bi-weekly analytics reports",
          "Community management (5hrs/week)",
          "Paid ads management ($200 ad spend)",
          "Priority support",
          "Monthly strategy calls"
        ],
        popular: true
      },
      {
        name: "Enterprise Package",
        usd: 1200,
        from: true,
        summary: "Comprehensive social media solution",
        features: [
          "All major platforms",
          "40+ posts per month",
          "Premium content creation",
          "Video & motion graphics",
          "Influencer outreach",
          "Weekly analytics reports",
          "Full community management",
          "Advanced paid advertising",
          "Dedicated account manager",
          "24/7 support",
          "Custom integrations"
        ]
      }
    ]
  },
  {
    slug: "digital-marketing",
    title: "Digital marketing",
    quoteName: "Digital Marketing",
    intro: "Search, ads and email, set up and measured in Google Analytics.",
    includes: ["Search engine optimisation","Google Ads","Email campaigns","Google Analytics setup and reports","Landing page improvements","Automated follow-ups"],
    packages: [
      {
        name: "Starter Marketing",
        usd: 400,
        summary: "Essential digital marketing for small businesses",
        features: [
          "Basic SEO optimization",
          "Google My Business setup",
          "Social media setup",
          "Monthly analytics report",
          "Email marketing setup",
          "Basic keyword research",
          "Competitor analysis",
          "2 hours consultation/month"
        ]
      },
      {
        name: "Growth Marketing",
        usd: 800,
        summary: "Comprehensive marketing for growing businesses",
        features: [
          "Advanced SEO optimization",
          "Google Ads management ($500 ad spend)",
          "Email marketing campaigns",
          "Content marketing strategy",
          "Social media advertising",
          "Conversion optimization",
          "Bi-weekly reports",
          "Landing page optimization",
          "4 hours consultation/month",
          "A/B testing"
        ],
        popular: true
      },
      {
        name: "Enterprise Marketing",
        usd: 1500,
        from: true,
        summary: "Full-scale digital marketing solution",
        features: [
          "Complete SEO strategy",
          "Multi-platform PPC campaigns",
          "Marketing automation setup",
          "Advanced analytics & reporting",
          "Custom landing pages",
          "Lead nurturing campaigns",
          "Dedicated account manager",
          "Weekly strategy calls",
          "Custom integrations",
          "Priority support",
          "Unlimited consultations"
        ]
      }
    ]
  }
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
