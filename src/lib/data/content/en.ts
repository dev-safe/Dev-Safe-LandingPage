import type { Component } from 'svelte';
import { Code2, ShieldCheck, Mail, Globe } from '@lucide/svelte';
import founderImg from '$lib/assets/Founder.jpg';
import backendImg from '$lib/assets/Backend.jpg';
import cybersecurityImg from '$lib/assets/Cybersecurity.jpg';
import sendeurScreen from '$lib/assets/screens/sendeur-home.webp';
import eventraScreen from '$lib/assets/screens/eventra-home.webp';
import bookbridgeScreen from '$lib/assets/screens/bookbridge-home.webp';
import type { Lang } from '$lib/config/site';
import { bookbridgePlayUrl, googlePlayBadge } from './store';
import details from './details/en';
import type { EngagementModel, FaqItem, ProcessStep, ProjectSection, ServiceItem, ServiceOption, TeamMember } from './types';

// English is the source of truth: `SiteContent` is inferred from this object and every
// other language must match it exactly (see fr.ts), so a missing translation fails `npm run check`.
const en = {
  meta: {
    lang: 'en' as Lang,
    home: '/'
  },

  seo: {
    title: 'Cybersecurity & Rust Software Development in Cameroon | DevSafe',
    description:
      'A two-lane engineering agency in Yaoundé: application security reviews & authorised penetration testing, and Rust backends with SvelteKit, Flutter apps & care plans.',
    keywords: [
      'Cybersecurity agency Cameroon',
      'Penetration testing Yaoundé',
      'Rust software agency Cameroon',
      'Rust Axum ConnectRPC',
      'PostgreSQL RLS',
      'SvelteKit Flutter development Cameroon',
      'SENDEUR payments app',
      'BookBridge app',
      'Eventra ticketing platform'
    ],
    ogImageAlt: 'DevSafe: Cybersecurity and Software Development, built with Rust in Cameroon'
  },

  ui: {
    logoAlt: 'DevSafe logo',
    themeToggle: 'Toggle light or dark theme',
    menuToggle: 'Toggle menu',
    languageSwitch: {
      text: 'FR',
      hreflang: 'fr' as Lang,
      label: 'FR — Voir le site en français'
    },
    portraitAlt: (name: string, role: string) => `Portrait of ${name}, ${role} at DevSafe`,
    profileLabel: (name: string, network: string) => `${name} on ${network} (opens in a new tab)`
  },

  whatsapp: {
    label: 'Chat on WhatsApp',
    short: 'WhatsApp',
    ariaLabel: 'Chat with DevSafe on WhatsApp (opens in a new tab)',
    message: 'Hello DevSafe, I would like to discuss a project.',
    badge: 'Fastest way to reach us',
    helper: 'or send a written brief',
    cardTitle: 'Talk to us on WhatsApp',
    cardSubtitle: 'Quickest way to discuss scope, timeline, or an AppSec review—no long form needed.',
    quickTopics: [
      {
        label: 'AppSec review',
        message: 'Hello DevSafe, I would like to discuss an application security review or authorised pen-test.'
      },
      {
        label: 'Rust / Web / App build',
        message: 'Hello DevSafe, I have a software project (Rust / web / mobile) I would like to discuss.'
      },
      {
        label: 'Monthly care plan',
        message: 'Hello DevSafe, I would like to discuss a monthly care and security plan for our platform.'
      }
    ]
  },

  navigation: {
    logo: {
      textDev: 'DEV',
      textSafe: 'SAFE'
    },
    links: [
      { name: 'Services', href: '#services' },
      { name: 'Work', href: '#work' },
      { name: 'Team', href: '#team' },
      { name: 'Tools', href: '/tools' },
      { name: 'Contact', href: '#contact' }
    ],
    actions: {
      primary: { text: 'Contact', href: '#contact' }
    }
  },

  hero: {
    badge: 'Yaoundé, Cameroon · Rust enthusiasts',
    headline: 'Cybersecurity and software development, built with Rust.',
    subheadline:
      'A two-lane engineering agency in Yaoundé: application security reviews and authorised penetration testing on one side, Rust backends, web & Flutter apps and monthly care plans on the other.',
    cta: {
      primary: { text: 'Start a project', href: '#contact' },
      secondary: { text: 'See our work', href: '#work' }
    },
    ferrisAlt: 'Ferris, the Rust programming language mascot',
    gearAlt: 'Rust programming language gear',
    proof: [
      '3rd place · ICT for Africa Summit',
      'Top 5 · PROMOTE 2026',
      'Featured on CRTV',
      '4 active clients (2 public, 2 NDA)'
    ]
  },

  services: {
    heading: 'Two lanes. One engineering standard.',
    subtitle: 'We test systems like attackers and build backends in Rust.',
    items: [
      {
        slug: 'cybersecurity',
        icon: ShieldCheck as unknown as Component,
        title: 'Cybersecurity',
        description:
          'We test your applications and infrastructure like an attacker under written authorisation, then hand you a clear report and a prioritised fix plan.',
        points: [
          'Authorised penetration testing & AppSec reviews (written RoE)',
          'IDOR, authentication & JWT access-control testing',
          'API input validation & server hardening',
          'Plain-language report + prioritised remediation plan'
        ],
        tags: ['Pen-testing', 'AppSec Reviews', 'Hardening', 'NDA']
      },
      {
        slug: 'software-development',
        icon: Code2 as unknown as Component,
        title: 'Software Development',
        description:
          'Production backends written in Rust, paired with fast SvelteKit web platforms, low-bandwidth Flutter Android apps and optional monthly care plans.',
        points: [
          'Rust backends with Axum, Tokio & Diesel',
          'Typed ConnectRPC, gRPC & Protobuf APIs',
          'PostgreSQL with Row-Level Security',
          'SvelteKit, Flutter, Mobile Money & monthly care plans'
        ],
        tags: ['Rust', 'Axum', 'ConnectRPC', 'PostgreSQL RLS', 'SvelteKit', 'Flutter']
      }
    ] as ServiceItem[]
  },

  workSection: {
    heading: 'Selected Work',
    subtitle: 'Client systems and our own product—built and shipped in Yaoundé.'
  },

  clientWork: {
    heading: 'Client Work',
    subtitle: 'Four active client projects. Here are the two we can show.',
    projects: [
      {
        slug: 'sendeur',
        title: 'SENDEUR',
        tagline: 'Social payments, digital wallet & merchant app',
        description:
          'Digital wallet and social payments platform with QR scan-to-pay, P2P transfers, Mobile Money top-ups and withdrawals, merchant acceptance, bill pay, tiered KYC verification and chat—backed by a Rust Axum + ConnectRPC engine.',
        statusBadge: 'Active build',
        isLive: false,
        tags: ['Rust', 'Axum', 'ConnectRPC', 'Flutter', 'Mobile Money'],
        screenshot: {
          src: sendeurScreen,
          alt: 'SENDEUR mobile wallet screen showing Scan, Pay / Receive, Send and Top up actions, masked balance with Level 0 KYC badge, Mobile Money and merchant services, and Chats/Feed/Wallet navigation',
          width: 460,
          height: 1024,
          caption: 'SENDEUR · Flutter wallet app'
        }
      },
      {
        slug: 'eventra',
        title: 'Eventra',
        tagline: 'Event ticketing & payments platform',
        description:
          'Event platform for organisers in Cameroon: secure QR tickets, paid voting contests and service bookings, backed by Rust gRPC services with MTN and Orange Mobile Money payouts.',
        statusBadge: 'Live',
        isLive: true,
        tags: ['Rust', 'gRPC', 'SvelteKit', 'Mobile Money'],
        screenshot: {
          src: eventraScreen,
          alt: 'Eventra web platform home screen: "Transform your events into power", with Create an event, Become a Partner and View events buttons, and stats showing 200+ events organized, 50k+ votes processed and 98% satisfaction',
          width: 1024,
          height: 677,
          caption: 'Eventra · live web platform'
        }
      }
    ],
    confidential: {
      count: '+2',
      title: 'active client projects under NDA',
      text: 'Ask about relevant work during your call.',
      link: { text: 'Start a project', href: '#contact' }
    }
  } as ProjectSection,

  products: {
    heading: 'Our Products',
    subtitle: 'Products we design, build, own, and operate ourselves.',
    projects: [
      {
        slug: 'bookbridge',
        title: 'BookBridge',
        tagline: 'Peer-to-peer textbook marketplace',
        description:
          'Students find, buy and sell textbooks nearby, with escrow-protected Mobile Money payments and seller ratings.',
        highlights: ['3rd place · ICT for Africa Summit', 'Top 5 · PROMOTE 2026', 'Featured on CRTV'],
        statusBadge: 'Live on Google Play',
        isLive: true,
        tags: ['Flutter', 'Escrow payments', 'Android'],
        screenshot: {
          src: bookbridgeScreen,
          alt: 'BookBridge app home screen: book search, a nearby-books banner, social impact stats and nearby textbook listings priced in FCFA',
          width: 520,
          height: 1074,
          caption: 'BookBridge · Android app'
        },
        link: { text: 'Get it on Google Play', href: bookbridgePlayUrl, badge: googlePlayBadge.en }
      }
    ]
  } as ProjectSection,

  team: {
    heading: 'The Team Behind DevSafe',
    subtitle: 'Three people in Yaoundé: a lead for software, a lead for cybersecurity, and a founder who works across both.',
    certificationsLabel: 'Certifications',
    members: [
      {
        name: 'Verla Berinyuy Ndey',
        role: 'Founder & CEO',
        isFounder: true,
        description:
          'Cybersecurity and software builder. Sets DevSafe’s direction and product strategy, and works hands-on in both lanes.',
        initials: 'VB',
        tags: ['Rust', 'Pen-testing', 'Flutter', 'SvelteKit'],
        image: founderImg,
        profiles: {
          linkedin: 'https://www.linkedin.com/in/verla-berinyuy-ndey-15b1262a5/',
          github: 'https://github.com/DCT-Berinyuy'
        }
      },
      {
        name: 'Engon Ken Morel',
        role: 'Co-Founder & CTO',
        isFounder: true,
        description:
          'Systems architect behind DevSafe’s Rust backends, PostgreSQL Row-Level Security, ConnectRPC/Protobuf APIs, and BookBridge’s multi-party payment pipeline.',
        initials: 'KM',
        tags: ['Rust', 'PostgreSQL', 'ConnectRPC', 'Protobuf'],
        image: backendImg,
        profiles: {
          linkedin: 'https://www.linkedin.com/in/engon-morel-8ba00a296/',
          github: 'https://github.com/ken-morel'
        }
      },
      {
        name: 'Bryan Besong',
        role: 'Cybersecurity Lead',
        isFounder: false,
        description:
          'BSc in Cybersecurity. Leads security reviews across DevSafe’s products and client projects. Works across red team and blue team methods, with hands-on practice in Burp Suite, Nmap and Wireshark on Hack The Box and TryHackMe.',
        certifications: 'CDSA, CJCA',
        initials: 'BB',
        tags: ['Pen-testing', 'Blue Team', 'Burp Suite'],
        image: cybersecurityImg,
        profiles: {
          linkedin: 'https://www.linkedin.com/in/bryan-besong-495b88339/',
          medium: 'https://medium.com/@tanyibesong.bryanmaurice'
        }
      }
    ] as TeamMember[],
    ethos: {
      eyebrow: 'Why clients work with us',
      pillars: [
        {
          title: 'Direct to the engineers',
          text: 'Talk directly to the CTO writing the Rust backend, the Cybersecurity Lead reviewing your APIs, and the Founder steering delivery—no middlemen or account-manager layers.'
        },
        {
          title: 'Young, ambitious, already shipping',
          text: 'Cybersecurity and systems engineers in Yaoundé active in OWASP and GDGoC, recognised at ICT for Africa (3rd place) and PROMOTE 2026 (Top 5), shipping real platforms instead of slide decks.'
        },
        {
          title: 'Engineered for local constraints',
          text: 'Low-footprint Rust backends, fast SvelteKit & Flutter interfaces, and native MTN/Orange Mobile Money flows built for real mobile bandwidth.'
        }
      ]
    }
  },

  process: {
    heading: 'How we work',
    subtitle:
      'A written scope and price before you commit—weekly working demos, a security gate before release, and full client IP ownership.',
    steps: [
      {
        number: '01',
        title: 'Scoping on WhatsApp or brief',
        text: 'Tell us what you need. We reply within 24 hours with a clear plan and a written quote.'
      },
      {
        number: '02',
        title: 'Written scope & deposit',
        text: 'Fixed milestone scope, price, Rules of Engagement (for security), and kickoff deposit before work starts.',
        isGate: true
      },
      {
        number: '03',
        title: 'Weekly demos & security gate',
        text: 'Working software every week, reviewed by our Cybersecurity Lead before any release.',
        isGate: true
      },
      {
        number: '04',
        title: 'Handover & care plan',
        text: '100% code and IP ownership on final payment, plus an optional monthly care plan.'
      }
    ] as ProcessStep[],
    modelsHeading: 'Three ways to work with us',
    models: [
      {
        id: 'security',
        badge: 'Cybersecurity',
        title: 'AppSec Review & Hardening',
        timeline: '1–2 weeks · Fixed scope',
        description:
          'Authorised penetration testing and code/API security review under written Rules of Engagement and mutual NDA.',
        deliverables: [
          'Auth, JWT & IDOR access-control testing',
          'API input validation & server hardening',
          'Prioritised plain-language remediation report',
          'Optional re-verification once patched'
        ],
        ctaLabel: 'Scope a security review',
        whatsappMessage:
          'Hello DevSafe, I would like to scope an AppSec review & hardening engagement.'
      },
      {
        id: 'software',
        badge: 'Software',
        title: 'Milestone System Build',
        timeline: 'Milestone-based · Rust / Web / Mobile',
        description:
          'End-to-end engineering with Rust backends, SvelteKit web platforms or Flutter Android apps built for low-bandwidth reality.',
        deliverables: [
          'Rust (Axum, Tokio, ConnectRPC) & PostgreSQL RLS',
          'SvelteKit web or Flutter Android client',
          'MTN & Orange Mobile Money integration',
          'Security gate review before handover'
        ],
        ctaLabel: 'Scope a system build',
        whatsappMessage:
          'Hello DevSafe, I would like to scope a milestone system build (Rust / web / mobile).'
      },
      {
        id: 'care',
        badge: 'Ongoing',
        title: 'Monthly Care & Security Plan',
        timeline: 'Monthly retainer · Live systems',
        description:
          'Keep shipped products reliable, patched and monitored on a predictable fixed monthly retainer.',
        deliverables: [
          'Hosting & uptime monitoring',
          'Dependency & security patch updates',
          'Mobile Money webhook health checks',
          'Small scheduled improvements & priority fixes'
        ],
        ctaLabel: 'Ask about a care plan',
        whatsappMessage:
          'Hello DevSafe, I would like to discuss a monthly care & security plan for our live platform.'
      }
    ] as EngagementModel[],
    priceNote:
      'Pricing depends on scope, integrations and timeline—you always get a written quote in XAF, USD or EUR before committing.'
  },

  faq: {
    heading: 'Questions, answered',
    subtitle: 'Anything else, message us directly on WhatsApp.',
    items: [
      {
        q: 'How do pricing and deposits work?',
        a: 'Every project begins with a written scope and a fixed milestone price in XAF, USD or EUR before work starts. A kickoff deposit opens each milestone, and pass-through cloud or SMS costs are billed separately at cost.'
      },
      {
        q: 'Who owns the source code and IP?',
        a: 'You do. Clients receive 100% ownership of the repository, infrastructure configuration and intellectual property upon final milestone payment.'
      },
      {
        q: 'Can you integrate MTN and Orange Mobile Money?',
        a: 'Yes. We have shipped automated MTN and Orange Mobile Money collections, escrow and payouts across Eventra, SENDEUR and BookBridge.'
      },
      {
        q: 'How do confidentiality and security compliance work?',
        a: 'Every security review runs under signed written owner authorisation, Rules of Engagement and mutual NDA. Where formal statutory compliance audits are required under Cameroonian law, we coordinate alongside ANTIC-accredited auditors.'
      }
    ] as FaqItem[]
  },

  ctaBanner: {
    heading: 'Start a conversation',
    subtext:
      'Tell us what you are building, securing, or maintaining. We reply within 24 hours with a written scope and proposal, and mutual NDA is available from the first call.',
    action: {
      text: 'contact@devsafe.cm',
      href: 'mailto:contact@devsafe.cm?subject=DevSafe Project Inquiry'
    },
    formHeading: 'Prefer a written brief?',
    form: {
      name: { label: 'Your name', placeholder: 'Verla B.' },
      email: { label: 'Email address', placeholder: 'you@company.com' },
      service: {
        label: 'Lane',
        options: [
          { value: 'security', label: 'Application security review / pen-test' },
          { value: 'software', label: 'Software development (Rust / Web / Mobile)' },
          { value: 'care', label: 'Monthly care & security plan' },
          { value: 'general', label: 'General inquiry' }
        ] as { value: ServiceOption; label: string }[]
      },
      message: { label: 'Project details', placeholder: 'Briefly describe what you need...' },
      submit: 'Send message',
      submitting: 'Sending...',
      errorPrefix: 'Error:',
      errorFailed: 'Submission failed. Please try again.',
      errorNetwork: 'Network error. Reach us directly on WhatsApp or email us.'
    },
    success: {
      heading: 'Message received',
      thanks: 'Thank you,',
      sent: 'We will reply to',
      within: 'within 24 hours.',
      again: 'Send another message'
    }
  },

  tools: {
    navLabel: 'Tools',
    seoTitle: 'Free Security Headers & HTTPS Quick Checker | DevSafe',
    seoDescription:
      'Run a fast, passive HTTP security headers and HTTPS check on any public website. Instant A+ to F grade and prioritised fix tips—no intrusive scanning.',
    eyebrow: 'Free utility · Passive check',
    heading: 'Security Headers & HTTPS Checker',
    lead: 'Check whether a public website exposes HSTS, Content-Security-Policy, clickjacking, MIME-sniffing, and server-version leaks. Read-only HEAD request—zero intrusive scanning.',
    form: {
      label: 'Public website URL or domain',
      placeholder: 'example.com',
      submit: 'Check headers',
      submitting: 'Checking…',
      tryExample: 'Try devsafe.cm'
    },
    disclaimer:
      'Passive & read-only: checks public HTTP response headers only. It never probes endpoints, submits forms or replaces an authorised AppSec review.',
    statusLabels: {
      pass: 'Pass',
      warn: 'Warn',
      fail: 'Missing'
    },
    summary: {
      scoreLabel: 'Score',
      finalUrlLabel: 'Final URL',
      statusLabel: 'HTTP status',
      redirectsLabel: 'Redirects',
      upgradedLabel: 'Upgraded to HTTPS',
      yes: 'Yes',
      no: 'No',
      observedLabel: 'Observed header',
      noneLabel: 'Not set',
      recommendationLabel: 'Fix tip',
      ctaHeading: 'Want a real human AppSec review?',
      ctaText:
        'Headers are only the outer layer. We test authentication, access control (IDOR/JWT), API validation and server hardening under written Rules of Engagement & NDA.',
      ctaButton: 'Send results on WhatsApp',
      whatsappTemplate: (domain: string, grade: string, score: number) =>
        `Hello DevSafe, I just checked ${domain} on devsafe.cm/tools (grade ${grade}, ${score}/100) and would like to discuss an AppSec review.`
    },
    errors: {
      invalid_url: 'Enter a valid public domain or http(s) URL (no credentials or custom ports).',
      blocked_target: 'Internal, localhost and raw IP targets are blocked for safety.',
      rate_limited: 'Too many checks from this connection. Please wait a few minutes and try again.',
      dns_failed: 'Could not resolve DNS for that domain. Check the spelling and try again.',
      timeout: 'The target server took too long to respond (6s limit).',
      too_many_redirects: 'Too many redirects while reaching that URL.',
      unreachable: 'Could not connect to that server. Make sure it is publicly reachable.',
      network: 'Network error while running the check. Please try again.'
    },
    checks: {
      https: {
        title: 'HTTPS transport',
        description: 'Ensures traffic is encrypted in transit to prevent interception and tampering.',
        fix: 'Serve the site over HTTPS with a valid TLS certificate and redirect all HTTP traffic with a 301 to HTTPS.'
      },
      hsts: {
        title: 'Strict-Transport-Security (HSTS)',
        description: 'Instructs browsers to only ever connect over HTTPS, blocking protocol-downgrade attacks.',
        fix: 'Send Strict-Transport-Security: max-age=31536000; includeSubDomains; preload on HTTPS responses.'
      },
      csp: {
        title: 'Content-Security-Policy (CSP)',
        description: 'Restricts which scripts, styles, frames and APIs the browser may load—key defense against XSS.',
        fix: 'Define a strict CSP starting with default-src \'self\' and frame-ancestors \'none\', avoiding \'unsafe-eval\' and \'unsafe-inline\' where possible.'
      },
      clickjacking: {
        title: 'Clickjacking protection',
        description: 'Prevents hostile websites from embedding your pages inside hidden iframes.',
        fix: 'Set X-Frame-Options: DENY (or SAMEORIGIN) alongside CSP frame-ancestors \'none\'.'
      },
      nosniff: {
        title: 'X-Content-Type-Options',
        description: 'Stops browsers from MIME-sniffing files into executable scripts.',
        fix: 'Add X-Content-Type-Options: nosniff to every response.'
      },
      referrer: {
        title: 'Referrer-Policy',
        description: 'Limits how much URL path or query data leaks to third-party sites on navigation.',
        fix: 'Use Referrer-Policy: strict-origin-when-cross-origin or no-referrer.'
      },
      permissions: {
        title: 'Permissions-Policy',
        description: 'Disables browser features your site does not need (camera, microphone, geolocation, USB).',
        fix: 'Send Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=().'
      },
      fingerprint: {
        title: 'Server & framework disclosure',
        description: 'Avoids advertising exact backend versions (e.g. X-Powered-By) that simplify attacker recon.',
        fix: 'Strip X-Powered-By and suppress detailed Server version numbers at the reverse proxy.'
      }
    }
  },

  details,

  footer: {
    tagline: 'Cybersecurity & Rust engineering, built in Yaoundé.',
    linksHeading: 'Pages',
    contactHeading: 'Contact',
    contact: {
      email: { text: 'contact@devsafe.cm', icon: Mail as unknown as Component },
      website: { text: 'devsafe.cm', icon: Globe as unknown as Component },
      whatsapp: { text: '+237 680 001 677' },
      linkedin: { text: 'LinkedIn' },
      github: { text: 'GitHub' }
    },
    bottom: {
      copyright: `© ${new Date().getFullYear()} DevSafe`,
      pride: 'Yaoundé, Cameroon',
      trademark: 'Google Play and the Google Play logo are trademarks of Google LLC.'
    }
  }
};

export type SiteContent = typeof en;

export default en;
