export type Language = "fr" | "en";
export const LANGUAGE_KEY = "badis-site-language";

export function readLanguage(storage: Pick<Storage, "getItem">): Language {
  try {
    return storage.getItem(LANGUAGE_KEY) === "en" ? "en" : "fr";
  } catch {
    return "fr";
  }
}

export function saveLanguage(storage: Pick<Storage, "setItem">, language: Language) {
  try {
    storage.setItem(LANGUAGE_KEY, language);
  } catch {
    // Language selection still works when browser storage is unavailable.
  }
}

export const english: Record<string, string> = {
  "Du code à la": "From code to",
  "production.": "production.",
  "J’aide vos équipes à rendre leur infrastructure reproductible, à fiabiliser leurs déploiements et à garder la maîtrise de leur plateforme.":
    "I help your teams build reproducible infrastructure, release with confidence and stay in control of their platform.",
  "Explorer les prestations": "Explore services",
  "Déplier les couches": "Unfold layers",
  "Rassembler les couches": "Reassemble layers",
  "Architecture en trois couches : infrastructure, plateforme et livraison.":
    "Three architecture layers: infrastructure, platform and delivery.",
  "Ambiance sonore": "Ambient sound",
  "Audio indisponible": "Audio unavailable",
  "Missions clients": "Client engagements",
  "Pendant quatre ans chez Oracle à Genève, j’ai aidé des équipes suisses à automatiser leurs déploiements, à migrer leurs bases de données et à exploiter leurs données métier.":
    "Over four years at Oracle in Geneva, I helped Swiss teams automate deployments, migrate databases and put their data to work.",
  "Discuter d’un projet similaire": "Discuss a similar project",
  "Parlons de votre": "Let’s talk about your",
  "prochain projet.": "next project.",
  "Un déploiement à fiabiliser, une migration à préparer ou une équipe à renforcer ? Dites-moi où vous en êtes et ce que vous aimeriez débloquer.":
    "A deployment to make more reliable, a migration to plan, or a team that needs a hand? Tell me where you are and what you’d like to tackle.",
  "Région de Genève": "Geneva area",
  "Sur site ou à distance": "On-site or remote",
  "Consultant Cloud & DevOps": "Cloud & DevOps consultant",
  "Écrivez-moi": "Email me",
  "Me retrouver sur LinkedIn": "Connect on LinkedIn",
  "Mission chez Oracle": "Engagement at Oracle",
  "Descendre vers mes missions": "Scroll through my work",
  "Détails techniques": "Technical details",
  "Mission suivante": "Next engagement",
  Expériences: "Experience",
  "Retour à la galerie": "Back to gallery",
  Prestations: "Services",
  Méthode: "Approach",
  Profil: "About",
  "Quatre ans chez Oracle à Genève, entre cloud et transmission.":
    "Four years at Oracle in Geneva, building cloud systems and training teams.",
  "Découvrir le parcours": "Explore my background",
  "Plus de 10 ans dans l’IT, du développement logiciel aux infrastructures Linux et cloud.":
    "10+ years in IT, from software development to Linux and cloud infrastructure.",
  "Explorer les missions": "Explore the engagements",
  "Infrastructure reproductible, déploiements fiables et plateformes Kubernetes.":
    "Reproducible infrastructure, reliable deployments and Kubernetes platforms.",
  "Voir les interventions": "Explore services",
  "Du premier diagnostic au transfert de compétences, en quatre étapes.":
    "From the first assessment to team handover in four steps.",
  "Parcourir les étapes": "See the four steps",
  "Un projet cloud en vue ? Un échange direct avec Badis.":
    "Planning a cloud project? Talk it through with Badis.",
  "Prendre contact": "Get in touch",
  Portfolio: "Portfolio",
  "(nouvel onglet)": "(opens in a new tab)",
  "Découvrez mon travail technique": "Explore my technical work",
  "Retrouvez mes réalisations, mes projets et mes choix techniques sur mon portfolio pour mieux découvrir mon profil et ma manière de travailler.":
    "Discover my projects, technical decisions and practical work to get a clearer picture of my background and approach.",
  "Explorer mon portfolio": "Explore my portfolio",
  Contact: "Contact",
  "Aller au contenu": "Skip to content",
  Confidentialité: "Privacy",
  "Les informations transmises par email servent à répondre à votre demande.":
    "Information you send by email is used to respond to your enquiry.",
  "En savoir plus sur vos données.": "Learn more about your data.",
  Disponible: "Available",
  "Consultant Cloud & DevOps · France, Suisse romande, remote":
    "Cloud & DevOps consultant · France, French-speaking Switzerland, remote",
  "Des infrastructures que vos équipes ": "Infrastructure your teams ",
  comprennent: "understand",
  ", déploient et font évoluer.": ", deploy and evolve.",
  "J’accompagne les entreprises et leurs équipes techniques qui veulent automatiser, fiabiliser et industrialiser leur cloud, leurs pipelines CI/CD et leurs plateformes de déploiement — avec une démarche claire et des résultats qui restent maintenables après mon départ.":
    "I help businesses and their technical teams automate, strengthen and streamline their cloud infrastructure, CI/CD pipelines and deployment platforms — with a clear approach and solutions they can maintain long after my engagement ends.",
  "Réponse sous 24 h": "Reply within 24 hours",
  "Vos enjeux": "Your challenges",
  "Vous vous reconnaissez peut‑être ici.": "Does any of this sound familiar?",
  "Une infrastructure créée à la main, que personne n’ose plus toucher":
    "Manually built infrastructure that no one dares to change",
  "Des pipelines CI/CD fragiles, lents ou encore trop manuels":
    "CI/CD pipelines that are fragile, slow or still too manual",
  "Des déploiements Docker / Kubernetes différents d’une équipe à l’autre":
    "Docker / Kubernetes deployments that vary from team to team",
  "Peu de documentation, peu de visibilité quand un incident survient":
    "Limited documentation and little visibility when incidents occur",
  "Le besoin de poser des fondations solides avant de grandir":
    "The need for solid foundations before scaling up",
  "Partir de votre problème, pas d’un catalogue d’outils.":
    "Start with your problem, not a list of tools.",
  "Cinq domaines d’intervention, toujours avec la même exigence : simple, robuste, documenté.":
    "Five areas of expertise, with one consistent standard: simple, robust, documented.",
  "« Notre infrastructure n’est pas reproductible. »":
    "“We can’t reproduce our infrastructure reliably.”",
  "Infrastructure Cloud automatisée": "Cloud infrastructure automation",
  "Je reprends votre existant et le transforme en Infrastructure as Code claire et maintenable, que vos équipes peuvent faire évoluer sans moi.":
    "I turn your existing infrastructure into clear, maintainable Infrastructure as Code that your teams can evolve independently.",
  "Audit et structuration IaC": "IaC assessment and structure",
  "Standards Terraform sur AWS, Azure ou OCI": "Terraform standards for AWS, Azure or OCI",
  "Environnements reproductibles et documentés": "Reproducible, documented environments",
  "« Chaque mise en production est un pari. »": "“Every production release feels like a gamble.”",
  "CI/CD & industrialisation": "CI/CD & delivery automation",
  "Je fiabilise vos chaînes de build, test et déploiement pour des releases prévisibles, moins d’étapes manuelles et un retour arrière maîtrisé.":
    "I strengthen your build, test and deployment pipelines for predictable releases, fewer manual steps and reliable rollbacks.",
  "GitHub Actions et GitLab CI": "GitHub Actions and GitLab CI",
  "Déploiements Docker industrialisés": "Standardised Docker deployments",
  "Releases, gestion d’erreurs et rollback": "Releases, error handling and rollback",
  "« Kubernetes est devenu difficile à gouverner. »":
    "“Kubernetes has become difficult to manage.”",
  "Kubernetes & Platform Engineering": "Kubernetes & Platform Engineering",
  "Je standardise vos déploiements conteneurisés et pose une plateforme interne à la mesure de la maturité de vos équipes, sans sur-ingénierie.":
    "I standardise your containerised deployments and build an internal platform suited to your teams’ maturity, without over-engineering.",
  "Standards Kubernetes, Helm et GitOps": "Kubernetes, Helm and GitOps standards",
  "Observabilité et diagnostic opérationnel": "Observability and operational troubleshooting",
  "Patterns réutilisables pour les équipes": "Reusable patterns for your teams",
  "« Nos équipes doivent monter en autonomie. »":
    "“Our teams need to become more self-sufficient.”",
  "Formation & transfert de compétences": "Training & knowledge transfer",
  "Ateliers pratiques sur Cloud, CI/CD, Terraform, Docker ou Kubernetes, pensés à partir de vos propres systèmes plutôt que d’exemples théoriques.":
    "Hands-on workshops covering Cloud, CI/CD, Terraform, Docker or Kubernetes, built around your own systems rather than theoretical examples.",
  "Ateliers terrain et vulgarisation": "Hands-on workshops and clear explanations",
  "Accompagnement à la montée en compétence": "Coaching to develop team expertise",
  "Documentation et passation opérationnelle": "Documentation and operational handover",
  "« Notre facture cloud augmente sans visibilité claire. »":
    "“Our cloud bill keeps growing, and we lack visibility.”",
  "FinOps & optimisation des coûts cloud": "FinOps & cloud cost optimisation",
  "J’analyse vos dépenses cloud, identifie les ressources sous-utilisées et priorise les optimisations en tenant compte des performances et des contraintes opérationnelles.":
    "I analyse your cloud spending, identify underused resources and prioritise optimisations while accounting for performance and operational constraints.",
  "Analyse des consommations et des principaux postes de dépenses":
    "Analysis of usage and key cost drivers",
  "Dimensionnement des ressources et suppression des ressources inutilisées":
    "Resource rightsizing and removal of unused resources",
  "Suivi budgétaire et recommandations priorisées":
    "Budget tracking and prioritised recommendations",
  "Une intervention structurée, ": "A structured engagement, ",
  "du cadrage à la livraison": "from scoping to delivery",
  "Chaque mission commence par une compréhension claire du contexte. L’objectif n’est pas d’ajouter des outils, mais de résoudre les bons problèmes dans le bon ordre.":
    "Every engagement starts with a clear understanding of your context. The aim is not to add more tools, but to solve the right problems in the right order.",
  Découverte: "Discovery",
  "Nous clarifions votre contexte, vos objectifs, vos contraintes techniques, vos délais et les problèmes à résoudre en priorité.":
    "Together, we clarify your context, goals, technical constraints, timelines and the problems that need addressing first.",
  Évaluation: "Assessment",
  "J’analyse l’existant : infrastructure, pipelines, déploiements, documentation, sécurité, observabilité et points de friction opérationnels.":
    "I assess your current infrastructure, pipelines, deployments, documentation, security, observability and operational pain points.",
  "Plan d’action": "Action plan",
  "Vous obtenez une roadmap claire, priorisée et directement exploitable, avec les actions à forte valeur ajoutée en premier.":
    "You receive a clear, prioritised and actionable roadmap, with the highest-value improvements first.",
  Implémentation: "Implementation",
  "Je mets en place les améliorations validées, avec documentation, transfert de connaissance et attention portée à la maintenabilité.":
    "I implement the agreed improvements, with documentation, knowledge transfer and a focus on long-term maintainability.",
  "Un consultant senior qui livre — et qui transmet.":
    "A senior consultant who delivers — and shares expertise.",
  "Je suis Badis Merakchi, consultant indépendant Cloud & DevOps basé près de Genève. J’interviens sur l’automatisation d’infrastructure, les pipelines CI/CD, les environnements cloud et les fondations Platform Engineering, dans des contextes techniques exigeants.":
    "I’m Badis Merakchi, an independent Cloud & DevOps consultant based near Geneva. I work on infrastructure automation, CI/CD pipelines, cloud environments and Platform Engineering foundations in demanding technical settings.",
  "Ma conviction : les meilleures solutions sont simples, robustes et adaptées à la maturité de l’équipe. Je ne complexifie pas l’existant, je le rends fiable, lisible et exploitable par ceux qui le feront vivre.":
    "I believe the best solutions are simple, robust and suited to the team’s maturity. Rather than adding complexity, I make existing systems reliable, understandable and manageable for the people who will run them.",
  "Cloud & IaC": "Cloud & IaC",
  "Terraform · AWS · Azure · OCI": "Terraform · AWS · Azure · OCI",
  Delivery: "Delivery",
  "CI/CD · Docker · Automatisation": "CI/CD · Docker · Automation",
  Plateforme: "Platform",
  "Kubernetes · Helm · GitOps": "Kubernetes · Helm · GitOps",
  Transmission: "Knowledge sharing",
  "Formateur, documentation, ateliers": "Training, documentation, workshops",
  "Formats d’intervention": "Engagement formats",
  "Audit court": "Short assessment",
  "3 à 5 jours": "3 to 5 days",
  "Renfort projet": "Project support",
  "Quelques semaines": "A few weeks",
  "Mission longue": "Long-term engagement",
  "Cloud, DevOps, Platform": "Cloud, DevOps, Platform",
  "Formation d’équipe": "Team training",
  "Ateliers et support": "Workshops and support",
  "Parlons de votre infrastructure.": "Let’s talk about your infrastructure.",
  "Quelques lignes suffisent : votre contexte, ce qui bloque aujourd’hui et votre horizon de démarrage. Je vous réponds sous 24 h pour voir si je peux vous aider.":
    "A few lines are all it takes: your context, what’s holding you back and when you’d like to start. I’ll reply within 24 hours to explore how I can help.",
  "Disponible pour de nouvelles missions": "Available for new engagements",
  "Sur site ou remote": "On-site or remote",
  "Mission courte ou longue": "Short or long-term engagements",
};

export const missionScreens = [
  {
    name: "Avaloq",
    focus: { fr: "Plateformes cloud", en: "Cloud platforms" },
    details: {
      fr: [
        [
          "Infrastructure as Code",
          "J’ai utilisé Terraform pour décrire les ressources des landing zones AWS et OCI et réutiliser les mêmes modèles de provisionnement d’un environnement à l’autre.",
        ],
        [
          "Configuration des machines",
          "Une fois les VM créées, Ansible prenait le relais pour appliquer leur configuration. Les équipes pouvaient ainsi faire évoluer séparément les ressources cloud et la configuration des serveurs.",
        ],
        [
          "Validation des changements",
          "J’ai mis en place des workflows GitHub Actions avec des approbations manuelles pour que les changements puissent être examinés avant leur application dans l’environnement concerné.",
        ],
        [
          "Accès et gouvernance",
          "Mon périmètre couvrait aussi le réseau, les droits IAM et les contrôles OCI Cloud Guard, en complément de l’administration des clusters.",
        ],
      ],
      en: [
        [
          "Infrastructure as code",
          "I used Terraform to define AWS and OCI landing-zone resources and reuse provisioning patterns across environments.",
        ],
        [
          "Machine configuration",
          "Once the VMs were provisioned, Ansible applied their configuration. Teams could maintain the cloud resources and server configuration separately.",
        ],
        [
          "Change approvals",
          "I set up GitHub Actions workflows with manual approval gates so changes could be reviewed before they reached the relevant environment.",
        ],
        [
          "Access and governance",
          "Alongside cluster administration, I worked on networking, IAM permissions and OCI Cloud Guard controls.",
        ],
      ],
    },
    tags: [
      "Platform Engineering",
      "AWS/OCI",
      "Terraform",
      "Ansible",
      "GitHub Actions",
      "Kubernetes",
    ],
    tools: "AWS · OCI · Kubernetes",
    title: {
      fr: "Un socle commun pour trois environnements",
      en: "A common foundation for three environments",
    },
    body: {
      fr: [
        "Chez Avaloq, j’ai travaillé sur les plateformes AWS et OCI utilisées en développement, en préproduction et en production. Les équipes devaient pouvoir appliquer les mêmes règles d’infrastructure dans les trois environnements.",
        "J’ai livré des socles cloud réutilisables avec Terraform et relié le provisionnement à la configuration des machines et au circuit de validation des changements. J’ai aussi administré des clusters Kubernetes, notamment sur Amazon EKS.",
      ],
      en: [
        "At Avaloq I worked on the AWS and OCI platforms used for development, staging and production. The teams needed a consistent way to apply infrastructure rules across all three environments.",
        "I delivered reusable cloud foundations with Terraform and connected provisioning to machine configuration and change approvals. I also administered Kubernetes clusters, including on Amazon EKS.",
      ],
    },
  },
  {
    name: "Swissquote",
    focus: { fr: "Bases de données", en: "Databases" },
    details: {
      fr: [
        [
          "Environnement cible",
          "Exadata Cloud@Customer était la plateforme de destination. J’ai accompagné l’équipe sur le volet Oracle Database de cette migration.",
        ],
        [
          "Scripts de migration",
          "J’ai contribué aux scripts utilisés par les équipes techniques pour exécuter les opérations de migration sur les bases concernées.",
        ],
        [
          "Performances des bases",
          "En parallèle des travaux de migration, j’ai participé au réglage des bases pour tenir compte du comportement des charges bancaires sur Exadata.",
        ],
      ],
      en: [
        [
          "Target environment",
          "Exadata Cloud@Customer was the destination platform. I supported the team on the Oracle Database side of the move.",
        ],
        [
          "Migration scripts",
          "I contributed to the scripts the technical teams used to carry out the migration operations on the databases in scope.",
        ],
        [
          "Database performance",
          "Alongside the migration work, I helped tune the databases for the behaviour of the banking workloads on Exadata.",
        ],
      ],
    },
    tags: ["Oracle Database", "Exadata Cloud@Customer"],
    title: { fr: "Migrer les bases de données bancaires", en: "Migrating banking databases" },
    body: {
      fr: [
        "Chez Swissquote, j’ai travaillé directement avec les équipes techniques de la banque sur la migration de bases Oracle vers Exadata Cloud@Customer. Ces bases servaient des applications bancaires pour lesquelles les performances comptaient autant que le transfert des données.",
        "Ma contribution a porté sur les opérations de migration, les scripts associés et le réglage des bases sur la plateforme cible. J’ai mené ces travaux avec les équipes techniques de Swissquote.",
      ],
      en: [
        "At Swissquote I worked directly with the bank’s technical teams on migrating Oracle databases to Exadata Cloud@Customer. The databases supported banking workloads, so performance on the target system mattered alongside the transfer itself.",
        "I contributed to migration operations, the associated scripts and database tuning on the target platform, working directly with Swissquote’s technical teams.",
      ],
    },
    tools: "Exadata Cloud@Customer",
  },
  {
    name: "IEC",
    focus: { fr: "Data & analytique", en: "Data & analytics" },
    details: {
      fr: [
        [
          "Transfert et transformation",
          "J’ai participé aux flux ETL et ELT. Selon le flux, la transformation intervenait avant le chargement dans l’entrepôt ou sur les données déjà chargées.",
        ],
        [
          "Entrepôt de données",
          "Les flux alimentaient Oracle Autonomous Data Warehouse (ADW), où les données préparées étaient disponibles pour des requêtes analytiques.",
        ],
        [
          "Exploitation analytique",
          "Oracle Analytics Cloud (OAC) donnait aux équipes un point d’accès aux jeux préparés. Mon travail sur les flux en amont contribuait à cette mise à disposition.",
        ],
      ],
      en: [
        [
          "Transfer and transformation",
          "I contributed to ETL and ELT workflows. Depending on the workflow, transformations took place before the data entered the warehouse or after it had been loaded.",
        ],
        [
          "Data warehouse",
          "The workflows fed Oracle Autonomous Data Warehouse (ADW), where the prepared datasets could be queried for analysis.",
        ],
        [
          "Analytics delivery",
          "Oracle Analytics Cloud (OAC) gave teams a way to explore prepared datasets. My upstream workflow work helped make that data available.",
        ],
      ],
    },
    tags: ["ETL / ELT", "Autonomous Data Warehouse", "Oracle Analytics"],
    title: { fr: "Du transfert de données à l’analyse", en: "From data transfer to analytics" },
    body: {
      fr: [
        "Pour l’IEC, j’ai contribué à une plateforme qui reliait la préparation des données à leur analyse. La mission couvrait le chemin entre les données à transférer et les jeux de données que les équipes pouvaient interroger.",
        "J’ai travaillé sur les flux de transfert et de transformation qui alimentaient Oracle Autonomous Data Warehouse. Les équipes pouvaient ensuite explorer les données préparées dans Oracle Analytics Cloud.",
      ],
      en: [
        "For IEC I contributed to a platform connecting data preparation to analytics. The engagement covered the path from incoming data to datasets the teams could query.",
        "I worked on transfer and transformation workflows feeding Oracle Autonomous Data Warehouse. Teams could then explore the prepared data in Oracle Analytics Cloud.",
      ],
    },
    tools: "ETL / ELT  ·  ADW  ·  Oracle Analytics",
  },
  {
    name: "Rothschild",
    focus: { fr: "Transferts sécurisés", en: "Secure transfers" },
    title: {
      fr: "Encadrer les transferts de données sensibles",
      en: "Control how sensitive data is transferred",
    },
    body: {
      fr: [
        "Pour Rothschild, j’ai conçu sur Oracle Cloud Infrastructure un service SFTP dédié aux échanges de données sensibles. Il fallait maîtriser à la fois le chemin réseau emprunté par un transfert et les identités autorisées à accéder au service.",
        "J’ai travaillé du provisionnement des machines jusqu’aux contrôles d’accès et d’audit. La banque disposait ainsi d’un service dont les points d’entrée et les accès pouvaient être contrôlés.",
      ],
      en: [
        "For Rothschild I designed a dedicated SFTP service on Oracle Cloud Infrastructure for sensitive data exchanges. The scope covered both the network path a transfer could take and the identities allowed to access the service.",
        "I worked from compute provisioning through access and audit controls, giving the bank a service with controlled entry points and traceable access.",
      ],
    },
    tags: ["OCI", "SFTP", "IAM", "SSH"],
    details: {
      fr: [
        [
          "Réseau OCI",
          "J’ai défini les réseaux virtuels (VCN), les sous-réseaux, le routage et l’adressage public ou privé des ressources nécessaires au service.",
        ],
        [
          "Service SFTP",
          "J’ai provisionné les machines, configuré les ports autorisés pour les transferts et mis en place l’authentification par clé SSH.",
        ],
        [
          "Identités et audit",
          "J’ai intégré le SSO et les règles IAM pour la gestion des accès, ainsi que les mécanismes d’audit nécessaires au suivi du service.",
        ],
      ],
      en: [
        [
          "OCI networking",
          "I designed the virtual cloud networks (VCNs), subnets, routing and public or private addressing required by the service.",
        ],
        [
          "SFTP service",
          "I provisioned the compute instances, configured the ports allowed for transfers and implemented SSH key authentication.",
        ],
        [
          "Identity and audit",
          "I integrated SSO and IAM policies for access management and implemented audit mechanisms for the service.",
        ],
      ],
    },
  },
  {
    name: "Corner Bank",
    focus: { fr: "Migration bancaire", en: "Banking migration" },
    title: { fr: "Préparer le passage à Exadata", en: "Prepare databases for the move to Exadata" },
    body: {
      fr: [
        "Chez Corner Bank, j’ai accompagné la migration de bases de données Oracle vers Exadata Cloud@Customer. J’intervenais sur le travail technique nécessaire au déplacement de charges bancaires critiques.",
        "J’ai contribué aux scripts de migration ainsi qu’au réglage des performances. Ces deux volets aidaient l’équipe à exécuter les opérations sur les bases et à préparer leur exploitation sur la plateforme cible.",
      ],
      en: [
        "At Corner Bank I supported the migration of Oracle databases to Exadata Cloud@Customer. My work focused on the database operations involved in moving critical banking workloads.",
        "I contributed migration scripts and helped tune database performance. This helped the team carry out database operations and prepare the workloads to run on the target platform.",
      ],
    },
    tags: ["Oracle Database", "Exadata Cloud@Customer"],
    details: {
      fr: [
        [
          "Exécution par scripts",
          "J’ai contribué à traduire les opérations de migration en scripts utilisables sur les bases concernées dans le cadre du passage à Exadata.",
        ],
        [
          "Réglage Oracle Database",
          "Le chantier de tuning portait sur les performances des bases associées aux charges bancaires, en complément du travail de migration.",
        ],
        [
          "Préparation à l’exploitation",
          "J’ai contribué au volet bases de données de la préparation opérationnelle sur Exadata Cloud@Customer, en reliant les travaux de migration à ceux de performance.",
        ],
      ],
      en: [
        [
          "Scripted operations",
          "I helped turn migration operations into scripts that could be run against the databases involved in the move to Exadata.",
        ],
        [
          "Oracle Database tuning",
          "Database tuning focused on performance for the banking workloads alongside the migration itself.",
        ],
        [
          "Operational readiness",
          "I supported database readiness on Exadata Cloud@Customer by working on both migration execution and workload performance.",
        ],
      ],
    },
  },
  {
    name: "LEMO",
    focus: { fr: "Infrastructure as Code", en: "Infrastructure as Code" },
    title: { fr: "Rendre le socle cloud reproductible", en: "Build a repeatable cloud foundation" },
    body: {
      fr: [
        "Pour préparer la migration de LEMO sur OCI, j’ai contribué à construire une landing zone, le socle qui définit comment créer les ressources, les relier au réseau et en attribuer les accès.",
        "Avec Terraform, j’ai travaillé à rendre ce socle réutilisable. L’équipe pouvait reprendre les définitions réseau et les règles d’accès pour provisionner l’infrastructure de manière cohérente.",
      ],
      en: [
        "To prepare LEMO’s migration to OCI, I helped build a landing zone defining how to create resources, connect them to the network and grant access.",
        "Using Terraform, I helped make that foundation reusable. The team could reapply its network definitions and access rules to provision infrastructure consistently.",
      ],
    },
    tags: ["Terraform", "OCI", "IAM"],
    details: {
      fr: [
        [
          "Provisionnement Terraform",
          "J’ai participé à l’automatisation de la création des ressources OCI. Les définitions Terraform formalisaient la base d’infrastructure à réutiliser au cours de la migration.",
        ],
        [
          "Configuration réseau",
          "Les éléments réseau faisaient partie de la landing zone. Leur définition dans le même socle permettait de les reprovisionner avec les ressources qui en dépendaient.",
        ],
        [
          "IAM et gouvernance",
          "J’ai intégré au travail sur l’infrastructure les règles de gestion des accès. Ces règles faisaient partie du socle reproductible utilisé pour la migration.",
        ],
      ],
      en: [
        [
          "Terraform provisioning",
          "I helped automate the creation of OCI resources. Terraform definitions captured the infrastructure foundation for reuse during migration.",
        ],
        [
          "Network configuration",
          "Networking was part of the landing zone. Defining it in the same foundation meant it could be reprovisioned alongside the resources that depended on it.",
        ],
        [
          "IAM and governance",
          "I included access management rules in the infrastructure work so they could be reapplied as part of the migration foundation.",
        ],
      ],
    },
  },
] as const;
