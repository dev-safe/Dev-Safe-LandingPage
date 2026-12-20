import type { Component } from 'svelte';
import { Code2, ShieldCheck, Mail, Globe } from '@lucide/svelte';
import founderImg from '$lib/assets/Founder.jpg';
import backendImg from '$lib/assets/Backend.jpg';
import cybersecurityImg from '$lib/assets/Cybersecurity.jpg';
import sendeurScreen from '$lib/assets/screens/sendeur-home.webp';
import eventraScreen from '$lib/assets/screens/eventra-home.webp';
import bookbridgeScreen from '$lib/assets/screens/bookbridge-home.webp';
import { bookbridgePlayUrl, googlePlayBadge } from './store';
import details from './details/fr';
import type { SiteContent } from './en';

const fr: SiteContent = {
  meta: {
    lang: 'fr',
    home: '/fr'
  },

  seo: {
    title: 'Cybersécurité & développement logiciel en Rust au Cameroun | DevSafe',
    description:
      'Une agence d’ingénierie à deux métiers à Yaoundé\u00A0: revues de sécurité applicative & tests d’intrusion autorisés, backends Rust, SvelteKit, Flutter & maintenance.',
    keywords: [
      'Agence de cybersécurité Cameroun',
      'Test d’intrusion Yaoundé',
      'Agence logicielle Rust Cameroun',
      'Rust Axum ConnectRPC',
      'PostgreSQL RLS',
      'Développement SvelteKit Flutter Cameroun',
      'Application de paiement SENDEUR',
      'Application BookBridge',
      'Plateforme de billetterie Eventra'
    ],
    ogImageAlt: 'DevSafe\u00A0: Cybersécurité et développement logiciel en Rust au Cameroun'
  },

  ui: {
    logoAlt: 'Logo DevSafe',
    themeToggle: 'Basculer entre le thème clair et sombre',
    menuToggle: 'Ouvrir ou fermer le menu',
    languageSwitch: {
      text: 'EN',
      hreflang: 'en',
      label: 'EN — View the site in English'
    },
    portraitAlt: (name: string, role: string) => `Portrait de ${name}, ${role} chez DevSafe`,
    profileLabel: (name: string, network: string) => `${name} sur ${network} (nouvel onglet)`
  },

  whatsapp: {
    label: 'Discuter sur WhatsApp',
    short: 'WhatsApp',
    ariaLabel: 'Discuter avec DevSafe sur WhatsApp (nouvel onglet)',
    message: 'Bonjour DevSafe, j’aimerais discuter d’un projet.',
    badge: 'Le plus rapide pour nous joindre',
    helper: 'ou envoyer un brief écrit',
    cardTitle: 'Écrivez-nous sur WhatsApp',
    cardSubtitle: 'Le moyen le plus simple pour parler de votre besoin, délai ou revue sécurité—sans formulaire.',
    quickTopics: [
      {
        label: 'Revue AppSec',
        message: 'Bonjour DevSafe, j’aimerais discuter d’une revue de sécurité applicative ou d’un test d’intrusion autorisé.'
      },
      {
        label: 'Projet Rust / Web / App',
        message: 'Bonjour DevSafe, j’ai un projet logiciel (Rust / web / mobile) dont j’aimerais discuter.'
      },
      {
        label: 'Forfait maintenance',
        message: 'Bonjour DevSafe, j’aimerais discuter d’un forfait mensuel de maintenance et sécurité pour notre plateforme.'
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
      { name: 'Réalisations', href: '#work' },
      { name: 'Équipe', href: '#team' },
      { name: 'Outils', href: '/tools' },
      { name: 'Contact', href: '#contact' }
    ],
    actions: {
      primary: { text: 'Contact', href: '#contact' }
    }
  },

  hero: {
    badge: 'Yaoundé, Cameroun · Passionnés de Rust',
    headline: 'Cybersécurité et développement logiciel, bâtis en Rust.',
    subheadline:
      'Une agence d’ingénierie à deux métiers à Yaoundé\u00A0: revues de sécurité applicative et tests d’intrusion autorisés d’un côté, backends Rust, web & Flutter et forfaits de maintenance de l’autre.',
    cta: {
      primary: { text: 'Démarrer un projet', href: '#contact' },
      secondary: { text: 'Voir nos réalisations', href: '#work' }
    },
    ferrisAlt: 'Ferris, la mascotte du langage de programmation Rust',
    gearAlt: 'Engrenage du langage de programmation Rust',
    proof: [
      '3e place · ICT for Africa Summit',
      'Top 5 · PROMOTE 2026',
      'Présenté sur la CRTV',
      '4 clients actifs (2 publics, 2 sous NDA)'
    ]
  },

  services: {
    heading: 'Deux métiers. Une même exigence.',
    subtitle: 'Nous testons les systèmes comme des attaquants et bâtissons les backends en Rust.',
    items: [
      {
        slug: 'cybersecurity',
        icon: ShieldCheck as unknown as Component,
        title: 'Cybersécurité',
        description:
          'Nous testons vos applications et infrastructures comme un attaquant sous autorisation écrite, puis vous remettons un rapport clair et un plan de correction priorisé.',
        points: [
          'Tests d’intrusion autorisés & revues AppSec (cadre écrit)',
          'Tests IDOR, authentification & contrôle d’accès JWT',
          'Validation des API & durcissement serveur',
          'Rapport en langage clair + plan de remédiation priorisé'
        ],
        tags: ['Tests d’intrusion', 'Revues AppSec', 'Durcissement', 'NDA']
      },
      {
        slug: 'software-development',
        icon: Code2 as unknown as Component,
        title: 'Développement logiciel',
        description:
          'Des backends de production écrits en Rust, associés à des plateformes web SvelteKit rapides, des apps Android Flutter sobres en données et des forfaits mensuels.',
        points: [
          'Backends Rust avec Axum, Tokio & Diesel',
          'API typées ConnectRPC, gRPC & Protobuf',
          'PostgreSQL avec Row-Level Security',
          'SvelteKit, Flutter, Mobile Money & forfaits mensuels'
        ],
        tags: ['Rust', 'Axum', 'ConnectRPC', 'PostgreSQL RLS', 'SvelteKit', 'Flutter']
      }
    ]
  },

  workSection: {
    heading: 'Réalisations choisies',
    subtitle: 'Systèmes clients et notre propre produit—conçus et livrés à Yaoundé.'
  },

  clientWork: {
    heading: 'Projets clients',
    subtitle: 'Quatre projets clients actifs. Voici les deux que nous pouvons montrer.',
    projects: [
      {
        slug: 'sendeur',
        title: 'SENDEUR',
        tagline: 'Paiements sociaux, portefeuille numérique et marchands',
        description:
          'Plateforme de portefeuille numérique et paiements sociaux\u00A0: paiement par QR code, transferts entre pairs, dépôts et retraits Mobile Money, encaissements marchands, factures, vérification KYC par paliers et messagerie—propulsée par un moteur Rust Axum + ConnectRPC.',
        statusBadge: 'En développement actif',
        isLive: false,
        tags: ['Rust', 'Axum', 'ConnectRPC', 'Flutter', 'Mobile Money'],
        screenshot: {
          src: sendeurScreen,
          alt: 'Écran du portefeuille mobile SENDEUR affichant Scan, Pay / Receive, Send et Top up, le solde masqué avec badge Level 0, les services Mobile Money et marchands, et la navigation Chats/Feed/Wallet',
          width: 460,
          height: 1024,
          caption: 'SENDEUR · application Flutter'
        }
      },
      {
        slug: 'eventra',
        title: 'Eventra',
        tagline: 'Plateforme de billetterie et de paiement pour événements',
        description:
          'Plateforme pour les organisateurs d’événements au Cameroun\u00A0: billets QR sécurisés, concours de votes payants et réservations sur backend Rust gRPC avec retraits Mobile Money MTN et Orange.',
        statusBadge: 'En ligne',
        isLive: true,
        tags: ['Rust', 'gRPC', 'SvelteKit', 'Mobile Money'],
        screenshot: {
          src: eventraScreen,
          alt: 'Écran d’accueil de la plateforme web Eventra\u00A0: «\u00A0Transform your events into power\u00A0», avec les boutons Create an event, Become a Partner et View events, et les statistiques 200+ événements organisés, 50k+ votes traités et 98\u00A0% de satisfaction',
          width: 1024,
          height: 677,
          caption: 'Eventra · plateforme web en ligne'
        }
      }
    ],
    confidential: {
      count: '+2',
      title: 'projets clients actifs sous NDA',
      text: 'Parlons des expériences pertinentes lors de votre appel.',
      link: { text: 'Démarrer un projet', href: '#contact' }
    }
  },

  products: {
    heading: 'Nos produits',
    subtitle: 'Des produits que nous concevons, développons, possédons et exploitons nous-mêmes.',
    projects: [
      {
        slug: 'bookbridge',
        title: 'BookBridge',
        tagline: 'Marketplace de manuels scolaires entre particuliers',
        description:
          'Les élèves et étudiants trouvent, achètent et vendent des manuels près de chez eux, avec paiement Mobile Money sous séquestre et notation des vendeurs.',
        highlights: ['3e place · ICT for Africa Summit', 'Top 5 · PROMOTE 2026', 'Présenté sur la CRTV'],
        statusBadge: 'Disponible sur Google Play',
        isLive: true,
        tags: ['Flutter', 'Paiement sous séquestre', 'Android'],
        screenshot: {
          src: bookbridgeScreen,
          alt: 'Écran d’accueil de l’application BookBridge\u00A0: recherche de livres, bannière des livres à proximité, statistiques d’impact social et annonces de manuels en FCFA',
          width: 520,
          height: 1074,
          caption: 'BookBridge · application Android'
        },
        link: { text: 'Disponible sur Google Play', href: bookbridgePlayUrl, badge: googlePlayBadge.fr }
      }
    ]
  },

  team: {
    heading: 'L’équipe derrière DevSafe',
    subtitle: 'Trois personnes à Yaoundé\u00A0: un responsable pour le logiciel, un responsable pour la cybersécurité, et un fondateur qui travaille sur les deux.',
    certificationsLabel: 'Certifications',
    members: [
      {
        name: 'Verla Berinyuy Ndey',
        role: 'Fondateur et PDG',
        isFounder: true,
        description:
          'Développeur et spécialiste en cybersécurité. Définit la direction de DevSafe et la stratégie produit, et intervient sur les deux domaines.',
        initials: 'VB',
        tags: ['Rust', 'Tests d’intrusion', 'Flutter', 'SvelteKit'],
        image: founderImg,
        profiles: {
          linkedin: 'https://www.linkedin.com/in/verla-berinyuy-ndey-15b1262a5/',
          github: 'https://github.com/DCT-Berinyuy'
        }
      },
      {
        name: 'Engon Ken Morel',
        role: 'Cofondateur & CTO',
        isFounder: true,
        description:
          'Architecte systèmes derrière les backends Rust de DevSafe, le Row-Level Security PostgreSQL, les API ConnectRPC/Protobuf et le pipeline de paiement de BookBridge.',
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
        role: 'Responsable Cybersécurité',
        isFounder: false,
        description:
          'Licence en cybersécurité. Dirige les revues de sécurité des produits et des projets clients de DevSafe. Travaille les approches red team et blue team, avec une pratique concrète de Burp Suite, Nmap et Wireshark sur Hack The Box et TryHackMe.',
        certifications: 'CDSA, CJCA',
        initials: 'BB',
        tags: ['Tests d’intrusion', 'Blue Team', 'Burp Suite'],
        image: cybersecurityImg,
        profiles: {
          linkedin: 'https://www.linkedin.com/in/bryan-besong-495b88339/',
          medium: 'https://medium.com/@tanyibesong.bryanmaurice'
        }
      }
    ],
    ethos: {
      eyebrow: 'Pourquoi nos clients nous choisissent',
      pillars: [
        {
          title: 'En direct avec les ingénieurs',
          text: 'Échangez directement avec le CTO qui écrit le backend Rust, le responsable cybersécurité qui revoit vos API et le fondateur qui pilote la livraison—sans intermédiaire.'
        },
        {
          title: 'Jeunes, ambitieux, déjà en production',
          text: 'Des ingénieurs cybersécurité et systèmes à Yaoundé, actifs à OWASP et GDGoC, primés à ICT for Africa (3e place) et PROMOTE 2026 (Top 5), qui livrent de vraies plateformes.'
        },
        {
          title: 'Conçu pour les réalités locales',
          text: 'Des backends Rust sobres en ressources, des interfaces SvelteKit & Flutter rapides et des flux MTN/Orange Mobile Money pensés pour les réseaux mobiles réels.'
        }
      ]
    }
  },

  process: {
    heading: 'Notre méthode',
    subtitle:
      'Un périmètre et un prix écrits avant de vous engager—démos chaque semaine, contrôle de sécurité avant mise en ligne et propriété intellectuelle intégrale.',
    steps: [
      {
        number: '01',
        title: 'Cadrage sur WhatsApp ou brief',
        text: 'Expliquez votre besoin. Nous répondons sous 24\u00A0heures avec un plan clair et un devis écrit.'
      },
      {
        number: '02',
        title: 'Périmètre écrit & acompte',
        text: 'Périmètre par jalons, prix fixe, cadre de test écrit (pour la sécurité) et acompte avant démarrage.',
        isGate: true
      },
      {
        number: '03',
        title: 'Démos hebdo & contrôle sécurité',
        text: 'Un logiciel fonctionnel chaque semaine, revu par notre responsable cybersécurité avant chaque mise en ligne.',
        isGate: true
      },
      {
        number: '04',
        title: 'Remise & forfait maintenance',
        text: '100\u00A0% du code et de la propriété intellectuelle au solde, plus un forfait mensuel optionnel.'
      }
    ],
    modelsHeading: 'Trois façons de travailler ensemble',
    models: [
      {
        id: 'security',
        badge: 'Cybersécurité',
        title: 'Revue AppSec & durcissement',
        timeline: '1–2 semaines · Forfait fixe',
        description:
          'Tests d’intrusion autorisés et revue de code/API sous cadre de test écrit (Rules of Engagement) et NDA mutuel.',
        deliverables: [
          'Tests d’authentification, JWT & contrôle d’accès IDOR',
          'Validation des API & durcissement serveur',
          'Rapport clair avec plan de correction priorisé',
          'Contre-vérification optionnelle après correctifs'
        ],
        ctaLabel: 'Cadrer une revue sécurité',
        whatsappMessage:
          'Bonjour DevSafe, j’aimerais cadrer une revue de sécurité applicative & durcissement.'
      },
      {
        id: 'software',
        badge: 'Logiciel',
        title: 'Développement par jalons',
        timeline: 'Par jalons · Rust / Web / Mobile',
        description:
          'Ingénierie complète avec backends Rust, plateformes web SvelteKit ou applications Flutter pensées pour les réseaux sobres en données.',
        deliverables: [
          'Rust (Axum, Tokio, ConnectRPC) & PostgreSQL RLS',
          'Web SvelteKit ou application Android Flutter',
          'Intégration MTN et Orange Mobile Money',
          'Revue de sécurité avant la remise'
        ],
        ctaLabel: 'Cadrer un projet logiciel',
        whatsappMessage:
          'Bonjour DevSafe, j’aimerais cadrer un développement par jalons (Rust / web / mobile).'
      },
      {
        id: 'care',
        badge: 'Continu',
        title: 'Forfait mensuel maintenance & sécurité',
        timeline: 'Abonnement mensuel · Systèmes en ligne',
        description:
          'Gardez vos plateformes en production fiables, à jour et surveillées pour un montant mensuel prévisible.',
        deliverables: [
          'Suivi d’hébergement & disponibilité',
          'Mises à jour de dépendances & correctifs sécurité',
          'Vérification des webhooks Mobile Money',
          'Petites évolutions planifiées & support prioritaire'
        ],
        ctaLabel: 'Demander un forfait maintenance',
        whatsappMessage:
          'Bonjour DevSafe, j’aimerais discuter d’un forfait mensuel de maintenance et sécurité.'
      }
    ],
    priceNote:
      'Les tarifs dépendent du périmètre, des intégrations et du délai—vous recevez toujours un devis écrit en FCFA, USD ou EUR avant de vous engager.'
  },

  faq: {
    heading: 'Questions fréquentes',
    subtitle: 'Pour toute autre question, écrivez-nous directement sur WhatsApp.',
    items: [
      {
        q: 'Comment fonctionnent les tarifs et acomptes\u00A0?',
        a: 'Chaque projet démarre avec un périmètre écrit et un prix fixe par jalon en FCFA, USD ou EUR. Un acompte ouvre chaque jalon, et les frais cloud ou SMS sont facturés séparément au coût réel.'
      },
      {
        q: 'À qui appartiennent le code source et la propriété intellectuelle\u00A0?',
        a: 'À vous. Le client détient 100\u00A0% du dépôt, de la configuration d’infrastructure et de la propriété intellectuelle dès le paiement du solde.'
      },
      {
        q: 'Intégrez-vous MTN et Orange Mobile Money\u00A0?',
        a: 'Oui. Nous avons livré des flux automatisés de collecte, séquestre et reversement MTN et Orange Mobile Money sur Eventra, SENDEUR et BookBridge.'
      },
      {
        q: 'Comment gérez-vous la confidentialité et la conformité sécurité\u00A0?',
        a: 'Chaque revue de sécurité s’exécute sous autorisation écrite signée, cadre de test (Rules of Engagement) et NDA mutuel. Lorsqu’un audit réglementaire obligatoire est requis par la loi camerounaise, nous intervenons en coordination avec des auditeurs agréés par l’ANTIC.'
      }
    ]
  },

  ctaBanner: {
    heading: 'Parlons de votre projet',
    subtext:
      'Expliquez-nous ce que vous bâtissez, sécurisez ou maintenez. Nous répondons sous 24\u00A0heures avec un périmètre écrit et chiffré, et un NDA mutuel dès le premier échange.',
    action: {
      text: 'contact@devsafe.cm',
      href: 'mailto:contact@devsafe.cm?subject=Demande de projet DevSafe'
    },
    formHeading: 'Vous préférez un brief écrit\u00A0?',
    form: {
      name: { label: 'Votre nom', placeholder: 'Verla B.' },
      email: { label: 'Adresse e-mail', placeholder: 'vous@entreprise.com' },
      service: {
        label: 'Domaine',
        options: [
          { value: 'security', label: 'Revue de sécurité applicative / test d’intrusion' },
          { value: 'software', label: 'Développement logiciel (Rust / Web / Mobile)' },
          { value: 'care', label: 'Forfait mensuel maintenance & sécurité' },
          { value: 'general', label: 'Demande générale' }
        ]
      },
      message: { label: 'Détails du projet', placeholder: 'Décrivez brièvement votre besoin...' },
      submit: 'Envoyer le message',
      submitting: 'Envoi...',
      errorPrefix: 'Erreur\u00A0:',
      errorFailed: 'L’envoi a échoué. Veuillez réessayer.',
      errorNetwork: 'Erreur réseau. Contactez-nous directement sur WhatsApp ou par e-mail.'
    },
    success: {
      heading: 'Message reçu',
      thanks: 'Merci,',
      sent: 'Nous répondrons à',
      within: 'sous 24\u00A0heures.',
      again: 'Envoyer un autre message'
    }
  },

  tools: {
    navLabel: 'Outils',
    seoTitle: 'Vérificateur gratuit d’en-têtes sécurité & HTTPS | DevSafe',
    seoDescription:
      'Analyse passive et rapide des en-têtes HTTP de sécurité et du HTTPS de tout site public. Note instantanée de A+ à F et correctifs priorisés—sans scan intrusif.',
    eyebrow: 'Outil gratuit · Contrôle passif',
    heading: 'Vérificateur d’en-têtes sécurité & HTTPS',
    lead: 'Vérifiez si un site public expose HSTS, Content-Security-Policy, la protection clickjacking, MIME-sniffing ou des versions serveur. Requête HEAD en lecture seule—zéro scan intrusif.',
    form: {
      label: 'URL ou domaine public',
      placeholder: 'exemple.com',
      submit: 'Analyser',
      submitting: 'Analyse…',
      tryExample: 'Tester devsafe.cm'
    },
    disclaimer:
      'Passif et en lecture seule\u00A0: analyse uniquement les en-têtes HTTP publics. Ne sonde aucun endpoint, ne soumet aucun formulaire et ne remplace pas une revue AppSec autorisée.',
    statusLabels: {
      pass: 'OK',
      warn: 'À renforcer',
      fail: 'Absent'
    },
    summary: {
      scoreLabel: 'Score',
      finalUrlLabel: 'URL finale',
      statusLabel: 'Statut HTTP',
      redirectsLabel: 'Redirections',
      upgradedLabel: 'Redirigé vers HTTPS',
      yes: 'Oui',
      no: 'Non',
      observedLabel: 'En-tête observé',
      noneLabel: 'Non défini',
      recommendationLabel: 'Correctif conseillé',
      ctaHeading: 'Besoin d’une vraie revue AppSec humaine\u00A0?',
      ctaText:
        'Les en-têtes ne sont que la première couche. Nous testons l’authentification, le contrôle d’accès (IDOR/JWT), la validation d’API et le durcissement serveur sous cadre écrit et NDA.',
      ctaButton: 'Envoyer le résultat sur WhatsApp',
      whatsappTemplate: (domain: string, grade: string, score: number) =>
        `Bonjour DevSafe, je viens d’analyser ${domain} sur devsafe.cm/fr/tools (note ${grade}, ${score}/100) et j’aimerais discuter d’une revue AppSec.`
    },
    errors: {
      invalid_url: 'Entrez un domaine public ou une URL http(s) valide (sans identifiants ni port personnalisé).',
      blocked_target: 'Les adresses internes, localhost et IP brutes sont bloquées par sécurité.',
      rate_limited: 'Trop d’analyses depuis cette connexion. Patientez quelques minutes puis réessayez.',
      dns_failed: 'Impossible de résoudre le DNS de ce domaine. Vérifiez l’orthographe et réessayez.',
      timeout: 'Le serveur cible a mis trop de temps à répondre (limite 6\u00A0s).',
      too_many_redirects: 'Trop de redirections pour atteindre cette URL.',
      unreachable: 'Impossible de joindre ce serveur. Vérifiez qu’il est accessible publiquement.',
      network: 'Erreur réseau pendant l’analyse. Veuillez réessayer.'
    },
    checks: {
      https: {
        title: 'Transport HTTPS',
        description: 'Garantit le chiffrement en transit contre l’interception et l’altération.',
        fix: 'Servez le site en HTTPS avec un certificat TLS valide et redirigez tout le trafic HTTP en 301 vers HTTPS.'
      },
      hsts: {
        title: 'Strict-Transport-Security (HSTS)',
        description: 'Oblige les navigateurs à se connecter uniquement en HTTPS pour bloquer les attaques de rétrogradation.',
        fix: 'Envoyez Strict-Transport-Security: max-age=31536000; includeSubDomains; preload sur les réponses HTTPS.'
      },
      csp: {
        title: 'Content-Security-Policy (CSP)',
        description: 'Limite les scripts, styles, iframes et API autorisés—défense majeure contre le XSS.',
        fix: 'Définissez une CSP stricte commençant par default-src \'self\' et frame-ancestors \'none\', en évitant \'unsafe-eval\' et \'unsafe-inline\' si possible.'
      },
      clickjacking: {
        title: 'Protection clickjacking',
        description: 'Empêche les sites malveillants d’intégrer vos pages dans des iframes cachées.',
        fix: 'Ajoutez X-Frame-Options: DENY (ou SAMEORIGIN) avec CSP frame-ancestors \'none\'.'
      },
      nosniff: {
        title: 'X-Content-Type-Options',
        description: 'Empêche les navigateurs d’interpréter des fichiers statiques comme des scripts.',
        fix: 'Ajoutez X-Content-Type-Options: nosniff sur toutes les réponses.'
      },
      referrer: {
        title: 'Referrer-Policy',
        description: 'Limite les informations d’URL transmises aux sites tiers lors de la navigation.',
        fix: 'Utilisez Referrer-Policy: strict-origin-when-cross-origin ou no-referrer.'
      },
      permissions: {
        title: 'Permissions-Policy',
        description: 'Désactive les fonctions navigateur inutiles (caméra, micro, géolocalisation, USB).',
        fix: 'Envoyez Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=().'
      },
      fingerprint: {
        title: 'Fuite de version serveur/framework',
        description: 'Évite d’exposer des versions exactes (ex.\u00A0X-Powered-By) qui facilitent la reconnaissance.',
        fix: 'Retirez X-Powered-By et masquez les numéros de version du serveur sur le reverse proxy.'
      }
    }
  },

  details,

  footer: {
    tagline: 'Cybersécurité & ingénierie Rust, conçues à Yaoundé.',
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
      pride: 'Yaoundé, Cameroun',
      trademark: 'Google Play et le logo Google Play sont des marques de Google LLC.'
    }
  }
};

export default fr;
