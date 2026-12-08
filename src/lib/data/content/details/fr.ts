import type { DetailContent } from '../types';
import { bookbridgePlayUrl, googlePlayBadge } from '../store';

// Version française de details/en.ts : mêmes faits, aucun chiffre inventé.
const details: DetailContent = {
  ui: {
    home: 'Accueil',
    services: 'Services',
    work: 'Projets clients',
    products: 'Produits',
    learnMore: 'En savoir plus',
    readCaseStudy: 'Voir l’étude de cas',
    bookConsultation: 'Démarrer un projet',
    otherServices: 'Autre service',
    faqHeading: 'Questions fréquentes',
    recognitionHeading: 'Distinctions',
    ownedProduct: 'Produit DevSafe',
    clientProject: 'Projet client',
    caseStudies: 'Études de cas',
    moreWork: 'Autres réalisations'
  },

  services: {
    cybersecurity: {
      seoTitle: 'Cybersécurité & tests d’intrusion au Cameroun | DevSafe',
      seoDescription:
        'Audits de sécurité et tests d’intrusion depuis Yaoundé. Nous testons vos systèmes comme un attaquant, puis livrons un rapport clair et un plan de correction priorisé.',
      h1: 'Cybersécurité & tests d’intrusion',
      lead: 'Nous testons vos systèmes comme le ferait un attaquant, puis vous remettons un rapport en langage clair et un plan priorisé pour corriger l’essentiel en premier.',
      formService: 'security',
      includes: {
        heading: 'Ce que couvre un audit',
        items: [
          { title: 'Authentification et contrôle d’accès', text: 'Qui peut se connecter, ce que chaque compte peut atteindre, et si une faille IDOR permet d’accéder aux données d’un autre utilisateur.' },
          { title: 'Protection et chiffrement des données', text: 'Comment les données sensibles sont stockées et transmises, et si elles restent protégées en cas de fuite.' },
          { title: 'API et validation des entrées', text: 'Si vos formulaires et vos API rejettent les entrées malveillantes au lieu de leur faire confiance.' },
          { title: 'Configuration serveur et hébergement', text: 'Services exposés, réglages par défaut et secrets qui ne devraient jamais être publics.' },
          { title: 'Plan de correction priorisé', text: 'Des résultats classés par niveau de risque et expliqués simplement, pour savoir quoi corriger en premier.' }
        ]
      },
      process: {
        heading: 'Comment ça se passe',
        steps: [
          { title: 'Consultation gratuite', text: 'Décrivez vos systèmes. Nous répondons sous 24\u00A0heures avec un plan clair et un pré-audit de sécurité gratuit.' },
          { title: 'Périmètre et NDA', text: 'Nous fixons le périmètre dans une proposition écrite. La plupart de nos clients travaillent avec nous sous NDA mutuel.' },
          { title: 'Tests', text: 'Nous éprouvons vos systèmes comme le ferait un attaquant, sur tous les points ci-dessus.' },
          { title: 'Rapport et plan de correction', text: 'Vous recevez un rapport en langage clair et un plan priorisé pour corriger l’essentiel en premier.' }
        ]
      },
      audience: {
        heading: 'Pour qui',
        items: [
          'Les entreprises qui gèrent des données clients ou de paiement',
          'Les écoles et universités qui proposent des services en ligne',
          'Les institutions qui numérisent leurs services',
          'Les équipes sur le point de lancer un site, une API ou une application'
        ]
      },
      faq: [
        {
          q: 'Combien coûte un audit de sécurité\u00A0?',
          a: 'Cela dépend de ce que nous testons. Nos tarifs sont pensés pour les institutions locales, pas pour les budgets des multinationales, et vous recevez une proposition écrite sous 24\u00A0heures.'
        },
        {
          q: 'Nos résultats restent-ils confidentiels\u00A0?',
          a: 'Oui. La confidentialité est notre règle par défaut et la plupart de nos clients travaillent avec nous sous NDA.'
        },
        {
          q: 'Que recevons-nous à la fin\u00A0?',
          a: 'Un rapport en langage clair sur ce que nous avons trouvé et un plan priorisé pour corriger l’essentiel en premier.'
        },
        {
          q: 'Pouvez-vous auditer des systèmes que DevSafe n’a pas construits\u00A0?',
          a: 'Oui. Nous auditons vos sites, applications et API existants, quel que soit leur développeur.'
        }
      ]
    },

    'software-development': {
      seoTitle: 'Développement Rust, web & mobile au Cameroun | DevSafe',
      seoDescription:
        'Backends Rust sûrs en mémoire (Axum, Tokio, ConnectRPC, PostgreSQL RLS, Diesel, Argon2), applications web SvelteKit et mobiles Flutter conçus à Yaoundé.',
      h1: 'Développement logiciel en Rust, web & mobile',
      lead: 'Des backends de production écrits en Rust, associés à des plateformes web SvelteKit rapides et des applications Android Flutter sobres en données—revus en sécurité avant livraison.',
      formService: 'software',
      includes: {
        heading: 'Ce que nous développons',
        items: [
          {
            title: 'Systèmes backend en Rust',
            text: 'Des services sûrs en mémoire avec Rust (Édition 2024), Axum et Tokio\u00A0: faible empreinte serveur et aucune pause de ramasse-miettes.'
          },
          {
            title: 'API typées ConnectRPC & gRPC',
            text: 'Des contrats Protobuf définis par schéma, partagés proprement entre backends Rust, applications web SvelteKit et clients Flutter.'
          },
          {
            title: 'PostgreSQL & sécurité Diesel',
            text: 'PostgreSQL avec Row-Level Security, migrations Diesel, hachage Argon2 et authentification JWT en couches contre les IDOR.'
          },
          {
            title: 'Applications web & Flutter',
            text: 'Des plateformes SvelteKit bilingues et des applications Android légères en Flutter pensées pour les réseaux à faible débit.'
          },
          {
            title: 'Pipelines Mobile Money',
            text: 'Collecte, séquestre et reversements automatisés MTN et Orange Mobile Money, comme sur SENDEUR, Eventra et BookBridge.'
          }
        ]
      },
      process: {
        heading: 'Notre méthode',
        steps: [
          { title: 'Architecture & périmètre', text: 'Consultation gratuite, schéma système et proposition écrite sous 24\u00A0heures.' },
          { title: 'Contrats & schémas', text: 'Contrats Protobuf, schémas SQL et règles Row-Level Security figés dès le départ.' },
          { title: 'Implémentation', text: 'Services Rust strictement typés et clients SvelteKit/Flutter livrés avec tests automatisés.' },
          { title: 'Audit & mise en ligne', text: 'Revue des endpoints et dépendances avant remise, avec propriété intellectuelle client intégrale.' }
        ]
      },
      audience: {
        heading: 'Pour qui',
        items: [
          'Les plateformes gérant paiements Mobile Money, séquestre ou reversements',
          'Les entreprises qui ont besoin d’un site, d’une API ou d’un outil interne rapide et sûr',
          'Les écoles et institutions qui passent au numérique',
          'Les fondateurs qui migrent un backend fragile ou lancent une v1 sécurisée'
        ]
      },
      stack: {
        heading: 'Stack principale',
        items: ['Rust (Édition 2024)', 'Axum', 'Tokio', 'ConnectRPC', 'gRPC / Protobuf', 'PostgreSQL (RLS)', 'Diesel', 'Argon2', 'SvelteKit', 'Flutter']
      },
      faq: [
        {
          q: 'Pourquoi développer vos backends en Rust\u00A0?',
          a: 'Rust élimine à la compilation des catégories entières de bugs mémoire et de concurrence, consomme très peu de RAM et reste rapide sous charge.'
        },
        {
          q: 'Pouvez-vous intégrer MTN et Orange Mobile Money\u00A0?',
          a: 'Oui. Eventra reverse les organisateurs via MTN et Orange Mobile Money, SENDEUR relie les portefeuilles Mobile Money, et notre CTO a conçu le circuit automatisé de BookBridge.'
        },
        {
          q: 'Développez-vous aussi bien des apps Android que du web\u00A0?',
          a: 'Oui. Nous développons des applications mobiles en Flutter (comme BookBridge sur Google Play et SENDEUR) et des plateformes web en SvelteKit.'
        },
        {
          q: 'Comment démarrer\u00A0?',
          a: 'Réservez une consultation gratuite. Nous répondons sous 24\u00A0heures avec un plan clair et une proposition écrite.'
        }
      ]
    }
  },

  projects: {
    bookbridge: {
      seoTitle: 'BookBridge\u00A0: marketplace de manuels entre étudiants | DevSafe',
      seoDescription:
        'BookBridge aide les étudiants camerounais à acheter et vendre des manuels près de chez eux, avec séquestre Mobile Money et notes vendeurs. App primée, disponible sur Google Play.',
      kind: 'product',
      story: {
        heading: 'Pourquoi nous l’avons créé',
        paragraphs: [
          'Après ses examens du GCE, notre fondateur avait une pile de manuels dont il n’avait plus besoin, et aucun moyen de joindre les élèves qui en cherchaient.',
          'Les livres existaient, les étudiants aussi. Il manquait la confiance\u00A0: un moyen sûr de se trouver, de s’accorder sur un prix et de payer.'
        ]
      },
      features: {
        heading: 'Ce que fait l’application',
        items: [
          { title: 'Des livres près de chez vous', text: 'Recherche par titre, auteur ou niveau, et filtres par université, niveau et filière.' },
          { title: 'Discuter et se rencontrer en sécurité', text: 'Messagerie avec les vendeurs et point de rencontre sûr sur le campus.' },
          { title: 'Paiement sous séquestre', text: 'Les paiements Mobile Money sont conservés sous séquestre pour protéger acheteurs et vendeurs.' },
          { title: 'Notes vendeurs vérifiées', text: 'Les notes aident les étudiants à savoir à qui ils ont affaire.' },
          { title: 'Pensée pour peu de données', text: 'Une application Android légère, conçue pour les petits forfaits internet.' },
          { title: 'Suivi de l’impact social', text: 'Le suivi en temps réel de l’impact des livres transmis à d’autres étudiants.' }
        ]
      },
      build: {
        heading: 'Comment nous l’avons construit',
        items: [
          'Application Android en Flutter',
          'Circuit de paiement mobile multipartite automatisé, construit par notre CTO'
        ]
      },
      links: [
        { text: 'Disponible sur Google Play', href: bookbridgePlayUrl, badge: googlePlayBadge.fr },
        { text: 'Visiter le site de BookBridge', href: 'https://bookbridge.devsafe.cm/' }
      ]
    },

    sendeur: {
      seoTitle: 'SENDEUR\u00A0: paiements sociaux, portefeuille et marchands | DevSafe',
      seoDescription:
        'SENDEUR réunit portefeuille numérique, paiement par QR code, transferts Mobile Money, encaissements marchands, vérification d’identité progressive et messagerie sur un backend Rust Axum + ConnectRPC.',
      kind: 'client',
      features: {
        heading: 'Ce que fait la plateforme',
        items: [
          { title: 'Scan QR & transferts instantanés', text: 'Scanner, payer, recevoir et envoyer des fonds entre particuliers et marchands depuis un seul écran.' },
          { title: 'Passerelle Mobile Money', text: 'Recharger le portefeuille, retirer des fonds et transférer directement vers Mobile Money.' },
          { title: 'Paiements marchands & factures', text: 'Régler des commerçants, encaisser des paiements clients et suivre ses factures dans l’application.' },
          { title: 'Vérification KYC progressive', text: 'Niveaux de vérification d’identité progressifs (Verify ID) liés à la sécurité et aux plafonds du compte.' },
          { title: 'Fil social & messagerie', text: 'Contacts, discussions et suivi d’activité intégrés aux opérations du portefeuille.' }
        ]
      },
      build: {
        heading: 'Comment nous l’avons construit',
        items: [
          'Backend Rust (Édition 2024) avec Axum et Tokio',
          'Contrats d’API typés ConnectRPC et Protobuf',
          'Base PostgreSQL avec migrations Diesel',
          'Hachage Argon2, authentification JWT et primitives cryptographiques en temps constant',
          'Client Flutter multiplateforme (Android & Web)'
        ]
      }
    },

    eventra: {
      seoTitle: 'Eventra\u00A0: billetterie et paiements Mobile Money | DevSafe',
      seoDescription:
        'Eventra est une plateforme événementielle pour les organisateurs au Cameroun\u00A0: billets QR sécurisés, votes payants et réservations, reversés via MTN et Orange Money.',
      kind: 'client',
      features: {
        heading: 'Ce que fait la plateforme',
        items: [
          { title: 'Billets QR sécurisés', text: 'Les participants reçoivent des billets QR que les organisateurs contrôlent à l’entrée.' },
          { title: 'Concours à vote payant', text: 'Les organisateurs peuvent lancer des concours où le public vote en payant.' },
          { title: 'Réservation de services', text: 'Des réservations de services événementiels, gérées sur la même plateforme.' },
          { title: 'Reversements Mobile Money', text: 'Les organisateurs sont payés via MTN et Orange Mobile Money.' }
        ]
      },
      build: {
        heading: 'Comment nous l’avons construit',
        items: ['Backend en Rust', 'API gRPC', 'Application web SvelteKit', 'Intégration MTN et Orange Mobile Money']
      }
    }
  },

  errorPage: {
    eyebrow: 'Erreur',
    notFoundTitle: 'Cette page n’existe pas',
    notFoundLead: 'Le lien est peut-être erroné, ou la page a été déplacée. Revenez à l’accueil pour découvrir nos services et nos réalisations.',
    errorTitle: 'Une erreur est survenue',
    errorLead: 'Veuillez réessayer dans un instant. Si le problème persiste, contactez-nous sur WhatsApp ou par e-mail.',
    backHome: 'Retour à l’accueil'
  }
};

export default details;
