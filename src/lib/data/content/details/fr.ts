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
        'Revues de sécurité applicative, durcissement serveur et tests d’intrusion autorisés depuis Yaoundé. Rapport clair et plan de correction priorisé.',
      h1: 'Sécurité applicative & tests d’intrusion',
      lead: 'Nous testons vos applications et serveurs sous autorisation écrite comme le ferait un attaquant, puis vous remettons un rapport clair et un plan priorisé pour corriger l’essentiel en premier.',
      formService: 'security',
      includes: {
        heading: 'Ce que couvre une revue',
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
          { title: 'Cadrage initial', text: 'Décrivez vos systèmes sur WhatsApp ou via le formulaire. Nous fixons le périmètre et envoyons une proposition écrite sous 24\u00A0heures.' },
          { title: 'Autorisation, cadre de test & NDA', text: 'Avant tout test, nous signons un NDA mutuel, un cadre écrit précisant les cibles autorisées (Rules of Engagement), et l’acompte de démarrage.' },
          { title: 'Tests', text: 'Nous éprouvons vos applications et serveurs autorisés comme le ferait un attaquant, sur tous les points ci-dessus.' },
          { title: 'Rapport & plan de correction', text: 'Vous recevez un rapport en langage clair, un plan de correction priorisé et une contre-vérification optionnelle après correctifs.' }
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
          q: 'Combien coûte une revue de sécurité\u00A0?',
          a: 'Cela dépend du périmètre cible et de sa complexité. Nos tarifs sont adaptés aux réalités locales, et vous recevez un devis écrit sous 24\u00A0heures après le cadrage.'
        },
        {
          q: 'Nos résultats restent-ils confidentiels\u00A0?',
          a: 'Oui. La confidentialité est notre règle par défaut et chaque mission s’effectue sous autorisation écrite signée, cadre d’engagement et NDA mutuel.'
        },
        {
          q: 'Que recevons-nous à la fin\u00A0?',
          a: 'Un rapport en langage clair sur ce que nous avons trouvé et un plan priorisé pour corriger l’essentiel en premier.'
        },
        {
          q: 'Pouvez-vous tester des systèmes que DevSafe n’a pas construits\u00A0?',
          a: 'Oui. Nous évaluons des sites, applications et API existants avec l’autorisation écrite de leur propriétaire.'
        },
        {
          q: 'Comment gérez-vous les audits réglementaires obligatoires\u00A0?',
          a: 'Nous assurons les revues de sécurité applicative, le durcissement et la préparation technique en amont. Lorsqu’une certification réglementaire est requise par la loi camerounaise, nous intervenons en coordination avec des auditeurs agréés par l’ANTIC.'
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
          },
          {
            title: 'Forfaits mensuels de maintenance',
            text: 'Suivi d’hébergement, correctifs de sécurité, surveillance de disponibilité et suivi Mobile Money après lancement.'
          }
        ]
      },
      process: {
        heading: 'Notre méthode',
        steps: [
          { title: 'Cadrage & contrat par jalons', text: 'Échange sur WhatsApp ou par brief écrit, suivi sous 24\u00A0heures d’un périmètre écrit, d’un prix par jalon et des conditions d’acompte.' },
          { title: 'Contrats & schémas', text: 'Contrats Protobuf, schémas SQL et règles Row-Level Security figés dès le départ.' },
          { title: 'Implémentation', text: 'Services Rust strictement typés et clients SvelteKit/Flutter livrés avec tests automatisés et démos par jalon.' },
          { title: 'Revue de sécurité & remise', text: 'Revue de sécurité interne avant mise en ligne, propriété intellectuelle intégrale au solde, et forfait mensuel optionnel.' }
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
          a: 'Écrivez-nous sur WhatsApp ou envoyez un brief écrit. Nous planifions un appel de cadrage et envoyons une proposition écrite par jalons sous 24\u00A0heures.'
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
      metrics: [
        { value: 'Google Play', label: 'En ligne sur Android' },
        { value: '3e place', label: 'ICT for Africa Summit' },
        { value: 'Top 5', label: 'PROMOTE 2026' },
        { value: 'CRTV', label: 'Présenté à la télévision' }
      ],
      story: {
        heading: 'Pourquoi nous l’avons créé',
        paragraphs: [
          'Après ses examens du GCE, notre fondateur avait une pile de manuels dont il n’avait plus besoin, et aucun moyen de joindre les élèves qui en cherchaient.',
          'Les livres existaient, les étudiants aussi. Il manquait la confiance\u00A0: un moyen sûr de se trouver, de s’accorder sur un prix et de payer.'
        ]
      },
      challenge: {
        heading: 'Le défi technique',
        summary:
          'Les étudiants avaient besoin d’échanger leurs manuels localement sans craindre les arnaques, la surconsommation de données mobiles ni les paiements incertains.',
        approaches: [
          {
            title: 'Sécurité par séquestre',
            text: 'Conception d’un circuit automatisé Mobile Money sous séquestre pour protéger les fonds de l’acheteur jusqu’à la remise confirmée du manuel.'
          },
          {
            title: 'Expérience Android légère',
            text: 'Un client Flutter pensé pour rester rapide et économe en données sur les petits forfaits étudiants.'
          },
          {
            title: 'Recherche orientée campus',
            text: 'Filtres par université, niveau et filière pour trouver le bon manuel à proximité plutôt que de parcourir des annonces généralistes.'
          }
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
      metrics: [
        { value: 'Rust 2024', label: 'Backend Axum + Tokio' },
        { value: 'ConnectRPC', label: 'Contrats Protobuf typés' },
        { value: 'Argon2 + JWT', label: 'Authentification durcie' },
        { value: 'Android & Web', label: 'Client Flutter multiplateforme' }
      ],
      challenge: {
        heading: 'Le défi technique',
        summary:
          'Réunir portefeuille numérique, paiements QR marchands, passerelle Mobile Money, KYC progressif et messagerie impose un typage strict et aucune concession sur l’authentification.',
        approaches: [
          {
            title: 'Contrats RPC pilotés par schéma',
            text: 'Définitions Protobuf partagées entre le serveur Rust Axum/ConnectRPC et le client Flutter pour éliminer les dérives d’API.'
          },
          {
            title: 'Authentification & données durcies',
            text: 'Hachage Argon2, JWT en couches, primitives cryptographiques en temps constant et migrations Diesel PostgreSQL versionnées.'
          },
          {
            title: 'Flux financiers & sociaux unifiés',
            text: 'Séparation claire entre transferts P2P, dépôts/retraits Mobile Money, encaissements marchands, factures et paliers KYC progressifs.'
          }
        ]
      },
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
      metrics: [
        { value: '200+', label: 'Événements organisés' },
        { value: '50k+', label: 'Votes traités' },
        { value: '98\u00A0%', label: 'Satisfaction plateforme' },
        { value: 'MTN & Orange', label: 'Reversements automatisés' }
      ],
      challenge: {
        heading: 'Le défi technique',
        summary:
          'Les plateformes événementielles subissent de forts pics de trafic lors des votes et des entrées, où les doublons de vote, faux billets ou retards de paiement brisent vite la confiance.',
        approaches: [
          {
            title: 'Concurrence Rust gRPC',
            text: 'Backend cœur en Rust avec API gRPC typées pour absorber les pics de votes et les contrôles de billets simultanés à faible empreinte serveur.'
          },
          {
            title: 'Billetterie QR pour l’entrée',
            text: 'Billets QR infalsifiables associés à un parcours de vérification rapide conçu pour les files d’attente en événement.'
          },
          {
            title: 'Reversements Mobile Money fiables',
            text: 'Intégration directe de MTN et Orange Mobile Money pour régler proprement les recettes de billetterie et de concours.'
          }
        ]
      },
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
