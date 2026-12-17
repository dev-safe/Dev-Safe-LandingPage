import type { DetailContent } from '../types';
import { bookbridgePlayUrl, googlePlayBadge } from '../store';

// Long-form copy for /services/[slug] and /work/[slug].
// Every statement here must be true: reuse facts already published on the site
// or on the product's own website, never invent figures.
const details: DetailContent = {
  ui: {
    home: 'Home',
    services: 'Services',
    work: 'Client work',
    products: 'Products',
    learnMore: 'Learn more',
    readCaseStudy: 'Read case study',
    bookConsultation: 'Start a project',
    otherServices: 'Other service',
    faqHeading: 'Frequently asked questions',
    recognitionHeading: 'Recognition',
    ownedProduct: 'Owned product',
    clientProject: 'Client project',
    caseStudies: 'Case studies',
    moreWork: 'More work'
  },

  services: {
    cybersecurity: {
      seoTitle: 'Cybersecurity & Penetration Testing in Cameroon | DevSafe',
      seoDescription:
        'Application security reviews, server hardening and authorised penetration testing from Yaoundé. Clear report and prioritised fix plan.',
      h1: 'Application security & penetration testing',
      lead: 'We test your applications and servers under written authorisation the way an attacker would, then hand you a plain-language report and a prioritised plan to fix what matters first.',
      formService: 'security',
      includes: {
        heading: 'What a review covers',
        items: [
          { title: 'Authentication & access control', text: 'Who can log in, what each account can reach, and whether IDOR lets one user see or change another user’s data.' },
          { title: 'Data protection & encryption', text: 'How sensitive data is stored and transmitted, and whether it stays protected if something leaks.' },
          { title: 'API & input validation', text: 'Whether your forms and APIs reject malicious input instead of trusting it.' },
          { title: 'Server & hosting configuration', text: 'Exposed services, default settings and secrets that should never be public.' },
          { title: 'Prioritised fix plan', text: 'Findings ranked by risk, explained in plain language, so your team knows what to fix first.' }
        ]
      },
      process: {
        heading: 'How it works',
        steps: [
          { title: 'Discovery & scoping', text: 'Tell us what you run via WhatsApp or the brief form. We define boundaries and send a written proposal within 24 hours.' },
          { title: 'Authorisation, RoE & NDA', text: 'Before testing begins, we sign a mutual NDA, written Rules of Engagement with exact target scope, and milestone terms with deposit.' },
          { title: 'Testing', text: 'We probe your authorised applications and servers the way an attacker would, across the areas listed above.' },
          { title: 'Report & fix plan', text: 'You receive a plain-language report, a prioritised fix plan, and optional re-verification once patched.' }
        ]
      },
      audience: {
        heading: 'Who it’s for',
        items: [
          'Businesses handling customer or payment data',
          'Schools and universities running online services',
          'Institutions moving their services online',
          'Teams about to launch a website, API or mobile app'
        ]
      },
      faq: [
        {
          q: 'How much does a security review cost?',
          a: 'It depends on target scope and complexity. Our pricing is built for local institutions, and you get a clear written quote within 24 hours of your scoping call.'
        },
        {
          q: 'Will our findings stay confidential?',
          a: 'Yes. Confidentiality is our default and every security engagement runs under signed written authorisation, Rules of Engagement and mutual NDA.'
        },
        {
          q: 'What do we receive at the end?',
          a: 'A plain-language report of what we found and a prioritised plan to fix what matters first.'
        },
        {
          q: 'Can you review systems DevSafe didn’t build?',
          a: 'Yes. We review existing websites, apps and APIs with the system owner’s written authorisation.'
        },
        {
          q: 'How do you handle regulated statutory audits?',
          a: 'We perform application security reviews, hardening and pre-audit readiness on your systems. Where statutory regulatory sign-off is required under Cameroonian law, we coordinate alongside ANTIC-accredited auditors.'
        }
      ]
    },

    'software-development': {
      seoTitle: 'Rust, Web & Mobile Software Development in Cameroon | DevSafe',
      seoDescription:
        'Memory-safe Rust backends (Axum, Tokio, ConnectRPC, PostgreSQL RLS, Diesel, Argon2), SvelteKit web apps and Flutter mobile apps built in Yaoundé.',
      h1: 'Software development in Rust, web & mobile',
      lead: 'Production backends written in Rust, paired with fast SvelteKit web platforms and low-bandwidth Flutter Android apps—all security-reviewed before handover.',
      formService: 'software',
      includes: {
        heading: 'What we build',
        items: [
          {
            title: 'Rust backend systems',
            text: 'Memory-safe services using Rust (Edition 2024), Axum and Tokio—low server footprint without garbage-collection pauses.'
          },
          {
            title: 'Typed ConnectRPC & gRPC APIs',
            text: 'Schema-first Protobuf contracts shared cleanly between Rust backends, SvelteKit web apps and Flutter clients.'
          },
          {
            title: 'PostgreSQL & Diesel security',
            text: 'PostgreSQL with Row-Level Security, Diesel migrations, Argon2 hashing and layered JWT auth to prevent IDOR.'
          },
          {
            title: 'Web & Flutter apps',
            text: 'Bilingual-ready SvelteKit web platforms and lightweight Android apps in Flutter built for low-data networks.'
          },
          {
            title: 'Mobile Money pipelines',
            text: 'Automated MTN and Orange Mobile Money collections, escrow and payouts, as shipped in SENDEUR, Eventra and BookBridge.'
          },
          {
            title: 'Monthly care plans',
            text: 'Hosting monitoring, security patches, uptime checks and Mobile Money webhook support after launch.'
          }
        ]
      },
      process: {
        heading: 'How we work',
        steps: [
          { title: 'Scoping & milestone contract', text: 'Discovery call on WhatsApp or via brief, followed within 24 hours by a written scope, fixed milestone price and deposit terms.' },
          { title: 'Contracts & schema', text: 'Protobuf contracts, SQL schemas and Row-Level Security boundaries locked down up front.' },
          { title: 'Implementation', text: 'Strictly typed Rust services and SvelteKit/Flutter clients built with automated tests and milestone demos.' },
          { title: 'Security gate & handover', text: 'Internal security review before release, full client IP ownership at final payment, and optional monthly care plan.' }
        ]
      },
      audience: {
        heading: 'Who it’s for',
        items: [
          'Platforms handling Mobile Money payments, escrow or payouts',
          'Businesses needing a fast, secure website, API or internal tool',
          'Schools and institutions taking their services digital',
          'Founders migrating fragile backends or launching a secure v1'
        ]
      },
      stack: {
        heading: 'Core stack',
        items: ['Rust (Edition 2024)', 'Axum', 'Tokio', 'ConnectRPC', 'gRPC / Protobuf', 'PostgreSQL (RLS)', 'Diesel', 'Argon2', 'SvelteKit', 'Flutter']
      },
      faq: [
        {
          q: 'Why build backends in Rust?',
          a: 'Rust eliminates entire classes of memory and concurrency bugs at compile time, uses minimal RAM and stays fast under load—which matters when hosting budgets and bandwidth are tight.'
        },
        {
          q: 'Can you integrate MTN and Orange Mobile Money?',
          a: 'Yes. Eventra pays organisers out through MTN and Orange Mobile Money, SENDEUR bridges Mobile Money wallets, and our CTO built BookBridge’s multi-party mobile payment pipeline.'
        },
        {
          q: 'Do you build Android apps as well as web apps?',
          a: 'Yes. We build mobile apps with Flutter (like BookBridge on Google Play and SENDEUR) and web platforms with SvelteKit.'
        },
        {
          q: 'How do we get started?',
          a: 'Message us on WhatsApp or send a written brief. We schedule a quick scoping call and send a written milestone proposal within 24 hours.'
        }
      ]
    }
  },

  projects: {
    bookbridge: {
      seoTitle: 'BookBridge: Peer-to-Peer Textbook Marketplace | DevSafe',
      seoDescription:
        'BookBridge helps Cameroonian students buy and sell textbooks nearby with Mobile Money escrow and seller ratings. Award-winning, now on Google Play.',
      kind: 'product',
      story: {
        heading: 'Why we built it',
        paragraphs: [
          'After his GCE exams, our founder had a pile of textbooks he no longer needed and no way to reach the students who did.',
          'The books existed and the students existed. The missing piece was trust: a safe way to find each other, agree on a price and pay.'
        ]
      },
      features: {
        heading: 'What it does',
        items: [
          { title: 'Find books nearby', text: 'Search by title, author or university level, and filter by university, level and major.' },
          { title: 'Chat and meet safely', text: 'Message sellers in the app and agree on a safe meeting spot on campus.' },
          { title: 'Escrow payments', text: 'Mobile Money payments are held in escrow, protecting buyers and sellers.' },
          { title: 'Verified seller ratings', text: 'Ratings help students know who they are dealing with.' },
          { title: 'Built for low data', text: 'A lightweight Android app designed for students on limited data plans.' },
          { title: 'Social impact tracking', text: 'Real-time tracking of the impact of books passed on to other students.' }
        ]
      },
      build: {
        heading: 'How we built it',
        items: [
          'Flutter Android app',
          'Automated multi-party mobile payment pipeline, built by our CTO'
        ]
      },
      links: [
        { text: 'Get it on Google Play', href: bookbridgePlayUrl, badge: googlePlayBadge.en },
        { text: 'Visit the BookBridge website', href: 'https://bookbridge.devsafe.cm/' }
      ]
    },

    sendeur: {
      seoTitle: 'SENDEUR: Social Payments, Digital Wallet & Merchant App | DevSafe',
      seoDescription:
        'SENDEUR combines a digital wallet, QR scan-to-pay, Mobile Money transfers, merchant payments, tiered KYC and chat on a Rust Axum + ConnectRPC backend.',
      kind: 'client',
      features: {
        heading: 'What it does',
        items: [
          { title: 'QR scan & instant transfers', text: 'Scan, pay, receive and send funds between people and merchants from one wallet screen.' },
          { title: 'Mobile Money bridge', text: 'Top up balances, withdraw funds and send directly to Mobile Money accounts.' },
          { title: 'Merchant payments & bills', text: 'Pay merchants, accept customer payments and track utility or recurring bills in-app.' },
          { title: 'Tiered KYC verification', text: 'Progressive identity verification levels (Verify ID) tied to account security and limits.' },
          { title: 'Social feed & messaging', text: 'Integrated contacts, chats and activity feed alongside wallet transactions.' }
        ]
      },
      build: {
        heading: 'How we built it',
        items: [
          'Rust (Edition 2024) backend with Axum and Tokio',
          'Typed ConnectRPC and Protobuf API contracts',
          'PostgreSQL database with Diesel migrations',
          'Argon2 password hashing, JWT auth and constant-time cryptography',
          'Cross-platform Flutter client (Android & Web)'
        ]
      }
    },

    eventra: {
      seoTitle: 'Eventra: Event Ticketing & Mobile Money Payments | DevSafe',
      seoDescription:
        'Eventra is an event platform for organisers in Cameroon: secure QR tickets, paid voting contests and bookings with MTN and Orange Mobile Money payouts.',
      kind: 'client',
      features: {
        heading: 'What it does',
        items: [
          { title: 'Secure QR tickets', text: 'Attendees get QR tickets that organisers can check at the door.' },
          { title: 'Paid voting contests', text: 'Organisers can run contests where the public votes by paying.' },
          { title: 'Service bookings', text: 'Bookings for event services, handled on the same platform.' },
          { title: 'Mobile Money payouts', text: 'Organisers are paid out through MTN and Orange Mobile Money.' }
        ]
      },
      build: {
        heading: 'How we built it',
        items: ['Rust backend', 'gRPC APIs', 'SvelteKit web app', 'MTN and Orange Mobile Money integration']
      }
    }
  },

  errorPage: {
    eyebrow: 'Error',
    notFoundTitle: 'This page doesn’t exist',
    notFoundLead: 'The link may be broken, or the page may have moved. Head back to the homepage to find our services and work.',
    errorTitle: 'Something went wrong',
    errorLead: 'Please try again in a moment. If it keeps happening, contact us on WhatsApp or by email.',
    backHome: 'Back to the homepage'
  }
};

export default details;
