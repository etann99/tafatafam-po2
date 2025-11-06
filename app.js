// SINGLE SOURCE OF TRUTH FOR NAV
const NAV_ITEMS = [
  { id:'accueil', label:'Accueil', icon:'🏠', page:'dashboard-page' },
  { id:'modules', label:'Mes Modules', icon:'📚', page:'modules-page' },
  { id:'myths', label:'Idées Reçues', icon:'💡', page:'myths-page' },
  { id:'advice', label:'Besoin de Conseils', icon:'❓', page:'conseils-page' },
  { id:'events', label:'Événements', icon:'🎤', page:'events-page' },
  { id:'tests', label:'Tests & Éval', icon:'📊', page:'evaluation-page' },
  { id:'profile', label:'Mon Profil', icon:'👤', page:'profile-page' },
  { id:'about', label:'À Propos', icon:'ℹ️', page:'about-page' },
  { id:'resources', label:'Ressources', icon:'🆘', page:'resources-page' }
];

// HARDCODED TEST DATA for debugging Accueil display
const TEST_MODULES = [
  {
    id: 'm1',
    title: 'Biologie de l\'Amour 101',
    description: 'Comprendre les mécanismes biologiques',
    duration: '15 min',
    icon: '💡',
    tier: 'Fondations',
    dimensions: ['lucidite', 'maturite']
  },
  {
    id: 'm2',
    title: 'Constructions Culturelles',
    description: 'L\'amour-passion vs l\'amour-contrat',
    duration: '20 min',
    icon: '🎭',
    tier: 'Fondations',
    dimensions: ['lucidite', 'ethique']
  },
  {
    id: 'm3',
    title: 'L\'Amour-Facebook à Madagascar',
    description: 'Comment Facebook transforme l\'amour',
    duration: '18 min',
    icon: '📱',
    tier: 'Fondations',
    dimensions: ['lucidite', 'toxicite']
  },
  {
    id: 'm4',
    title: 'Distinction Drague vs Amour',
    description: 'Deux dynamiques bien différentes',
    duration: '12 min',
    icon: '💕',
    tier: '1A - Célibataires',
    dimensions: ['maturite', 'communication']
  },
  {
    id: 'm5',
    title: 'Signes d\'une Saine Attirance',
    description: 'Curiosité vs Obsession',
    duration: '15 min',
    icon: '💚',
    tier: '1A - Célibataires',
    dimensions: ['estime', 'communication']
  },
  {
    id: 'm6',
    title: 'Déconstruction de Ma Relation',
    description: 'Analyser ce qui s\'est passé',
    duration: '20 min',
    icon: '🔍',
    tier: '1B - Expériences',
    dimensions: ['lucidite', 'maturite']
  },
  {
    id: 'm7',
    title: 'Reconnaître la Toxicité',
    description: 'Les signes d\'une relation toxique',
    duration: '20 min',
    icon: '🚨',
    tier: '2A - Couples',
    dimensions: ['toxicite', 'ethique']
  },
  {
    id: 'm8',
    title: 'Communication Authentique',
    description: 'Parler vrai dans le couple',
    duration: '18 min',
    icon: '💬',
    tier: '2B - Couples Sains',
    dimensions: ['communication', 'maturite']
  }
];

// Global state - stored in memory (NOT localStorage due to sandbox restrictions)
let appState = {
  user: {
    genre: null,
    statut: null,
    age: null
  },
  completedModules: [],
  quizScores: {},
  testScores: {},
  currentModule: null,
  lucidityScore: 0,
  progress: {
    lucidite: 0,
    ethique: 0,
    toxicite: 0,
    communication: 0,
    conflits: 0,
    estime: 0,
    maturite: 0
  },
  engagements: [],
  submittedQuestions: [],
  submittedMyths: []
};

// Myths data
const mythsData = {
  critical: [
    {
      id: 'myth1',
      title: '"Si tu l’aimes, tu couches avec lui"',
      what_told: 'Si tu refuses de coucher avec ton/ta partenaire, c’est que tu ne l’aimes pas vraiment.',
      reality: 'L’amour ≠ Obligation sexuelle. Le consentement est TON choix, toujours. Personne ne peut t’obliger.',
      why_believe: 'Les films et séries romantiques montrent le sexe comme "preuve ultime d’amour". Certains partenaires utilisent ce mythe pour manipuler.',
      red_flags: ['"Si tu m’aimes, tu accepteras"', 'Insistance après un refus', 'Menaces de rupture si tu refuses', 'Te faire sentir coupable'],
      how_different: 'Dis clairement NON. Un vrai partenaire respecte ton choix. Si pression continue = harcèlement. Contacte les ressources d’aide.'
    },
    {
      id: 'myth2',
      title: '"La jalousie = preuve d’amour"',
      what_told: 'S’il/elle est jaloux(se), c’est qu’il/elle tient à toi.',
      reality: 'Jalousie = Insécurité + Contrôle. Ce n’est PAS de l’amour. Confiance ≠ Surveillance.',
      why_believe: 'Les chansons et poèmes romantiques glorifient la jalousie. Certains pensent que "ne pas être jaloux = ne pas aimer".',
      red_flags: ['Vérification constante de ton téléphone/réseaux sociaux', 'Interdiction de parler à certaines personnes', 'Accusations sans preuves', 'Isolement de tes amis'],
      how_different: 'Une relation saine = confiance mutuelle. Tu as le droit d’avoir des amis. Si contrôle excessif = RED FLAG.'
    },
    {
      id: 'myth3',
      title: '"En amour, il faut toujours sacrifier"',
      what_told: 'Pour que ça marche, tu dois tout donner, même si tu souffres.',
      reality: 'Compromis ≠ Sacrifice. Tu ne dois jamais perdre ton identité ou tes valeurs pour quelqu’un.',
      why_believe: 'Confusion entre "faire des efforts" et "tout sacrifier". Les histoires romantiques montrent souvent l’abnegation totale.',
      red_flags: ['Tu abandonnes tes rêves/projets pour lui/elle', 'Tu changes complètement qui tu es', 'Tu te sens vide', 'Tes besoins ne comptent jamais'],
      how_different: 'Compromis = les DEUX font des efforts. Si seulement TOI sacrifies tout = déséquilibre toxique.'
    }
  ],
  frequent: [
    {
      id: 'myth4',
      title: '"Les couples doivent toujours avoir des rapports"',
      what_told: 'Un couple qui ne couche pas ensemble n’est pas un vrai couple.',
      reality: 'Beaucoup de couples heureux ont peu ou pas de sexe. L’asexualité existe. Votre rythme = votre choix.',
      why_believe: 'Pression sociale. Comparaison avec les autres. Médias qui montrent le sexe comme obligatoire.',
      red_flags: ['Pression de ton/ta partenaire pour "prouver" l’amour', 'Comparaison avec d’autres couples'],
      how_different: 'Parlez ensemble de vos besoins. Respectez les limites de chacun. Il n’y a pas de "norme".'
    },
    {
      id: 'myth5',
      title: '"Une fille doit être belle pour être aimée"',
      what_told: 'Si tu n’es pas belle/mince/parfaite, personne ne t’aimera.',
      reality: 'La beauté n’est PAS un prérequis pour l’amour. Il existe mille types de beauté. Tu es digne d’amour tel(le) que tu es.',
      why_believe: 'Réseaux sociaux, publicités, films qui montrent toujours des standards irréalistes.',
      red_flags: ['Partenaire critique constamment ton apparence', 'Il/elle te compare aux autres', 'Tu te sens jamais "assez"'],
      how_different: 'Travaille ton estime de soi. Un vrai partenaire t’aime pour qui tu es, pas juste ton apparence.'
    },
    {
      id: 'myth6',
      title: '"Sur Facebook, montre que tu es heureux(se)"',
      what_told: 'Si tu ne postes pas de photos de couple, c’est que ça va mal.',
      reality: 'L’amour-Facebook est une illusion. Les vraies relations se vivent hors ligne.',
      why_believe: 'Compétition sociale. Besoin de validation externe.',
      red_flags: ['Partenaire exige que tu postes constamment', 'Conflits si tu ne "prouves" pas l’amour publiquement'],
      how_different: 'Votre relation est entre vous deux, pas pour les likes. Vivez authentiquement.'
    }
  ],
  subtle: [
    {
      id: 'myth7',
      title: '"L’amour ça doit faire mal"',
      what_told: 'Si tu ne souffres pas, ce n’est pas du vrai amour.',
      reality: 'Douleur ≠ Profondeur d’amour. Une relation saine est MAJORITAIREMENT bonne. Si toujours douloureux = sortez.',
      why_believe: 'Chansons et poèmes qui romantisent la souffrance. Confusion entre "intensité" et "santé".',
      red_flags: ['Tu pleures plus que tu ne souris', 'Tu marches sur des œufs', 'Anxiété constante'],
      how_different: 'L’amour peut avoir des moments difficiles, mais si c’est constamment douloureux = ce n’est pas sain.'
    },
    {
      id: 'myth8',
      title: '"Passion intense = vrai amour"',
      what_told: 'Si ce n’est pas fou et intense, ce n’est pas de l’amour.',
      reality: 'L’amour sain peut être calme et stable. Passion ≠ Durabilité. L’intensité peut cacher de l’obsession.',
      why_believe: 'Films romantiques montrent toujours des passions dévorantes. On confond hormones avec amour profond.',
      red_flags: ['Hauts et bas extrêmes', 'Obsession mutuelle', 'Ne peux pas penser à autre chose'],
      how_different: 'L’amour durable est souvent plus calme. Stabilité > Montagnes russes émotionnelles.'
    },
    {
      id: 'myth9',
      title: '"Les garçons ont plus besoin de sexe"',
      what_told: 'C’est biologique, les hommes ont toujours envie.',
      reality: 'Les besoins sexuels varient SELON LA PERSONNE, pas le genre. Ce n’est ni génétique ni inévitable.',
      why_believe: 'Stéréotypes de genre enseignés depuis l’enfance.',
      red_flags: ['Utiliser ce mythe pour justifier pression sexuelle'],
      how_different: 'Tes besoins comptent autant. Genre ≠ Prédicteur de désir.'
    },
    {
      id: 'myth10',
      title: '"On perd sa personnalité en couple"',
      what_told: 'En couple, on devient "nous", plus "je".',
      reality: 'Couples sains = les DEUX gardent leur autonomie. Fusion ≠ Amour. Tu restes TOI.',
      why_believe: 'Modèles de couples fusionnels dans les médias.',
      red_flags: ['Tu ne fais plus rien sans lui/elle', 'Tu oublies tes passions', 'Tes amis disparaissent'],
      how_different: 'Couple = 2 personnes complètes qui se choisissent. Garde ton identité.'
    }
  ]
};

// FAQ data
const faqData = [
  {
    id: 'faq1',
    question: 'Il m’a dit que si je l’aime, je devrais accepter de coucher avec lui',
    answer: 'Ce que tu décris est de la manipulation. L’amour ≠ Obligation sexuelle. "Si tu m’aimes, tu..." est du chantage émotionnel. C’est un RED FLAG majeur. Dis-lui clairement NON. Si ça continue, c’est du harcèlement. Tu mérites quelqu’un qui respecte ton corps et tes choix.',
    category: 'Consentement',
    severity: 'critical'
  },
  {
    id: 'faq2',
    question: 'Je fais tout le travail émotionnel dans ma relation',
    answer: 'C’est un déséquilibre toxique. Une vraie relation = efforts des DEUX. Tu n’es pas responsable de son bonheur à lui/elle seul(e). Communique tes besoins clairement. S’il/elle refuse de changer ou minimise tes sentiments, tu dois décider si tu veux rester dans cette situation.',
    category: 'Équilibre',
    severity: 'high'
  },
  {
    id: 'faq3',
    question: 'Mon copain vérifie mon téléphone "parce qu’il m’aime"',
    answer: 'Non. C’est du contrôle, pas de l’amour. Confiance ≠ Surveillance. C’est une RED FLAG. Vous méritez confiance mutuelle. Un partenaire sain ne fouille pas dans ta vie privée. Si ça continue, reconsidère cette relation.',
    category: 'Contrôle',
    severity: 'high'
  },
  {
    id: 'faq4',
    question: 'On se dispute tout le temps mais on s’aime',
    answer: 'Disputes constantes ≠ Passion. C’est de l’épuisement émotionnel. L’amour seul ne suffit pas. Une relation saine a des désaccords MAIS aussi beaucoup de moments positifs. Si c’est majoritairement négatif, c’est toxique.',
    category: 'Conflits',
    severity: 'high'
  },
  {
    id: 'faq5',
    question: 'J’ai peur de le/la perdre alors j’accepte tout',
    answer: 'Peur de perdre quelqu’un ≠ Amour. C’est de la dépendance émotionnelle. Tu mérites quelqu’un avec qui tu te sens LIBRE, pas piagé(e). Travaille ton estime de soi. Tu es complet(e) avec ou sans cette personne.',
    category: 'Estime de Soi',
    severity: 'high'
  }
];

// Events data
const eventsData = [
  {
    id: 'event1',
    title: 'Conférence: L’Amour-Facebook Déconstruit',
    date: '2025-11-15',
    time: '15:00',
    duration: '90 min',
    format: 'En ligne (Zoom)',
    description: 'Découvrez comment Facebook transforme l’amour à Madagascar et apprenez à reconnaître les pièges des relations numériques.',
    speakers: ['Fondateur Tafatafam-po']
  },
  {
    id: 'event2',
    title: 'Atelier: Communication Saine en Couple',
    date: '2025-11-22',
    time: '14:00',
    duration: '3h',
    format: 'Physique - Ivandry, Antananarivo',
    description: 'Atelier interactif pour apprendre à communiquer authentiquement sans violence ni manipulation.',
    speakers: ['Psychologue partenaire'],
    capacity: 20
  },
  {
    id: 'event3',
    title: 'Webinaire: Le Consentement, c’est Quoi?',
    date: '2025-12-05',
    time: '18:00',
    duration: '60 min',
    format: 'En ligne (Zoom)',
    description: 'Comprendre le consentement au-delà du "non c’est non". Les zones grises, la pression subtile, et comment dire oui librement.',
    speakers: ['Expert en éducation sexuelle']
  }
];

// Module data
const modulesData = {
  tier0: [
    {
      id: 'bio101',
      title: "Biologie de l'Amour 101",
      duration: '15 min',
      description: "Comprendre les mécanismes biologiques de l'amour",
      tier: 'tier0'
    },
    {
      id: 'constructions',
      title: 'Constructions Culturelles',
      duration: '20 min',
      description: "L'amour-passion vs l'amour-contrat",
      tier: 'tier0'
    },
    {
      id: 'facebook',
      title: "L'Amour-Facebook à Madagascar",
      duration: '18 min',
      description: 'Comment Facebook transforme l\'amour',
      tier: 'tier0'
    }
  ],
  tier1a: [
    {
      id: 'drague-amour',
      title: 'Distinction Drague vs Amour',
      duration: '12 min',
      description: 'Deux choses bien différentes',
      tier: 'tier1a'
    },
    {
      id: 'saine-attirance',
      title: "Signes d'une Saine Attirance",
      duration: '15 min',
      description: 'Curiosité vs obsession',
      tier: 'tier1a'
    }
  ],
  tier1b: [
    {
      id: 'deconstruction',
      title: 'Déconstruction de Ma Dernière Relation',
      duration: '20 min',
      description: "Analyser ce qui s'est passé",
      tier: 'tier1b'
    },
    {
      id: 'cycles-toxiques',
      title: 'Sortir des Cycles Toxiques',
      duration: '25 min',
      description: 'Reconnaître et briser les patterns',
      tier: 'tier1b'
    },
    {
      id: 'estime-soi',
      title: "Reconstruire l'Estime de Soi",
      duration: '18 min',
      description: 'Après une relation difficile',
      tier: 'tier1b'
    }
  ],
  tier2a: [
    {
      id: 'reconnaitre-toxicite',
      title: 'Reconnaître la Toxicité',
      duration: '20 min',
      description: "Les signes d'une relation toxique",
      tier: 'tier2a'
    },
    {
      id: 'drapeaux-facebook',
      title: 'Drapeaux Rouges sur Facebook',
      duration: '15 min',
      description: 'Contrôle numérique et surveillance',
      tier: 'tier2a'
    }
  ],
  tier2b: [
    {
      id: 'confiance-controle',
      title: 'Confiance vs. Contrôle',
      duration: '22 min',
      description: 'La différence fondamentale',
      tier: 'tier2b'
    },
    {
      id: 'authenticite',
      title: 'Authenticité dans la Relation',
      duration: '18 min',
      description: 'Communication réelle et vulnérabilité',
      tier: 'tier2b'
    },
    {
      id: 'au-dela',
      title: 'Au-delà des Deux Modèles',
      duration: '20 min',
      description: "Créer votre propre forme d'amour",
      tier: 'tier2b'
    }
  ]
};

// Module content
const moduleContent = {
  'bio101': {
    title: "Biologie de l'Amour 101",
    duration: '15 min',
    description: "Comprendre les mécanismes biologiques de l'amour",
    sections: [
      {
        title: 'Introduction',
        content: `<p>L'amour n'est pas magique. Il repose sur des mécanismes biologiques précis, hérités de millions d'années d'évolution. Comprendre ces mécanismes, c'est commencer à reprendre le contrôle.</p>
        <p>Dans ce module, nous allons explorer la base scientifique de ce que nous appelons "l'amour" - non pas pour le réduire ou le diminuer, mais pour mieux le comprendre et éviter d'en être la victime.</p>`
      },
      {
        title: "L'Instinct de Reproduction",
        content: `<p>Tous les êtres vivants partagent un instinct fondamental : <strong>se reproduire</strong>. Chez les humains, cet instinct s'accompagne de sentiments complexes que nous appelons "l'amour".</p>
        <div class="info-box">
          <strong>💡 Point clé</strong>
          <p>Ce que nous ressentons comme de l'amour est souvent notre biologie qui nous pousse vers la reproduction. Ce n'est ni romantique ni mystérieux - c'est de la biologie.</p>
        </div>
        <p>Cela ne signifie pas que l'amour n'est "que" de la biologie. Mais comprendre cette base vous aide à ne pas être aveuglé par vos hormones.</p>`
      },
      {
        title: 'Sélection Naturelle et Attraction',
        content: `<p>Dans la nature, les femelles choisissent généralement les mâles qui présentent les meilleurs critères : force, santé, statut, ressources. C'est ce qu'on appelle la <strong>sélection sexuelle</strong>.</p>
        <p>Chez les humains :</p>
        <ul>
          <li>Les femmes sont biologiquement attirées par des hommes qui démontrent des capacités de protection et de provision</li>
          <li>Les hommes sont biologiquement attirés par des signes de santé et de fertilité</li>
          <li>Ces tendances existent indépendamment de notre éducation ou culture</li>
        </ul>
        <p>À Madagascar comme ailleurs, ces mécanismes biologiques influencent nos choix amoureux - même si nous n'en sommes pas conscients.</p>`
      },
      {
        title: 'Les Mécanismes Neuronaux',
        content: `<p>Quand tu tombes amoureux, ton cerveau libère des substances chimiques spécifiques :</p>
        <ul>
          <li><strong>Dopamine</strong> : Crée le sentiment d'euphorie et de plaisir</li>
          <li><strong>Ocytocine</strong> : Hormone de l'attachement (libérée pendant le contact physique)</li>
          <li><strong>Sérotonine</strong> : Diminue quand on est amoureux (d'où les pensées obsessionnelles)</li>
          <li><strong>Adrénaline</strong> : Provoque les palpitations, la nervosité</li>
        </ul>
        <div class="info-box">
          <strong>⚠️ Attention</strong>
          <p>Ces réactions chimiques sont temporaires. La phase "passionnée" dure généralement 6-24 mois. Après, le cerveau retourne à son état normal. C'est pourquoi tant de relations se terminent après cette période.</p>
        </div>`
      },
      {
        title: 'Ce que cela signifie pour toi',
        content: `<p>Comprendre la biologie de l'amour te permet de :</p>
        <ul>
          <li>Ne pas confondre l'attirance chimique avec un "amour véritable"</li>
          <li>Reconnaître quand tes hormones obscurcissent ton jugement</li>
          <li>Prendre des décisions plus lucides sur tes relations</li>
          <li>Ne pas t'accrocher à quelqu'un juste parce que ton cerveau libère de la dopamine</li>
        </ul>
        <p>L'amour n'est pas une chose mystérieuse qui "arrive". C'est un processus biologique que tu peux comprendre et, dans une certaine mesure, contrôler.</p>`
      }
    ],
    quiz: [
      {
        question: "L'amour est-il principalement un sentiment mystérieux ou un mécanisme biologique ?",
        options: [
          'Un sentiment mystérieux qui échappe à la science',
          'Un mécanisme biologique lié à la reproduction',
          'Un mélange égal des deux',
          'Uniquement une construction sociale'
        ],
        correct: 1
      },
      {
        question: 'Pourquoi les femelles ont-elles tendance à être plus sélectives dans le choix de partenaire ?',
        options: [
          'Par éducation culturelle uniquement',
          'Parce qu\'elles investissent plus dans la reproduction (grossesse, allaitement)',
          'Par manque de confiance en elles',
          'Il n\'y a pas de différence, c\'est un mythe'
        ],
        correct: 1
      },
      {
        question: 'Combien de temps dure généralement la phase "passionnée" de l\'amour ?',
        options: [
          'Toute la vie si c\'est le vrai amour',
          '3-6 mois maximum',
          '6-24 mois environ',
          'Elle ne se termine jamais'
        ],
        correct: 2
      },
      {
        question: 'Quelle hormone est responsable du sentiment d\'attachement ?',
        options: [
          'Dopamine',
          'Adrénaline',
          'Ocytocine',
          'Testostérone'
        ],
        correct: 2
      },
      {
        question: 'Que devrait te permettre de comprendre la biologie de l\'amour ?',
        options: [
          'De manipuler les autres plus facilement',
          'De ne jamais tomber amoureux',
          'De prendre des décisions plus lucides sur tes relations',
          'De prouver que l\'amour n\'existe pas'
        ],
        correct: 2
      }
    ]
  },
  'constructions': {
    title: 'Constructions Culturelles',
    duration: '20 min',
    description: "L'amour-passion vs l'amour-contrat",
    sections: [
      {
        title: 'Introduction',
        content: `<p>L'amour tel que nous le connaissons aujourd'hui n'a pas toujours existé. Il est en grande partie une <strong>construction culturelle</strong> qui varie selon les époques et les sociétés.</p>
        <p>À Madagascar, deux modèles coexistent et entrent souvent en conflit : l'amour-passion (importé d'Occident via les médias) et l'amour-contrat (modèle traditionnel malgache).</p>`
      },
      {
        title: 'Le Modèle Traditionnel : L\'Amour-Contrat',
        content: `<p>Dans le modèle traditionnel malgache :</p>
        <ul>
          <li>Le mariage est avant tout une <strong>alliance entre familles</strong></li>
          <li>L'amour romantique n'est pas le critère principal</li>
          <li>La stabilité, le respect mutuel et les responsabilités familiales priment</li>
          <li>Le choix des partenaires implique les parents et la communauté</li>
        </ul>
        <div class="info-box">
          <strong>📚 Contexte historique</strong>
          <p>Ce modèle a fonctionné pendant des siècles car il créait des structures sociales stables. L'amour romantique était vu comme trop instable pour fonder une famille.</p>
        </div>`
      },
      {
        title: 'Le Modèle Occidental : L\'Amour-Passion',
        content: `<p>Le modèle occidental moderne, véhiculé par les films et réseaux sociaux :</p>
        <ul>
          <li>L'amour romantique est LA raison de se mettre en couple</li>
          <li>"Suivre son cœur" est présenté comme la plus haute valeur</li>
          <li>Le couple doit être fusionnel, exclusif, passionné</li>
          <li>Si la passion disparaît, la relation n'a plus de sens</li>
        </ul>
        <p>Ce modèle crée des attentes irréalistes :</p>
        <ul>
          <li>Trouver "l'âme sœur" parfaite</li>
          <li>Maintenir la passion initiale toute la vie</li>
          <li>Que l'amour "suffit" pour surmonter tous les obstacles</li>
        </ul>`
      },
      {
        title: 'Le Conflit à Madagascar',
        content: `<p>Les jeunes malgaches aujourd'hui sont coincés entre :</p>
        <ul>
          <li>Les attentes familiales (modèle traditionnel)</li>
          <li>Les désirs personnels influencés par les médias (modèle passion)</li>
          <li>La réalité économique qui limite les choix</li>
        </ul>
        <div class="info-box">
          <strong>💔 Conséquence</strong>
          <p>Beaucoup de jeunes vivent des relations "Facebook" (passion apparente) tout en cachant la réalité à leur famille, créant un double standard épuisant.</p>
        </div>`
      },
      {
        title: 'Vers une Troisième Voie',
        content: `<p>Ni l'amour-passion aveugle ni l'amour-contrat rigide ne sont des solutions parfaites. Une approche lucide combinerait :</p>
        <ul>
          <li>La reconnaissance des sentiments (aspect passion)</li>
          <li>Mais avec lucidité sur leur nature temporaire</li>
          <li>L'importance de la compatibilité pratique (aspect contrat)</li>
          <li>Tout en respectant le choix individuel</li>
          <li>La construction consciente d'une relation stable</li>
        </ul>
        <p>L'objectif : choisir consciemment plutôt que d'être porté par les hormones ou contraint par la tradition.</p>`
      }
    ],
    quiz: [
      {
        question: 'Dans le modèle traditionnel malgache, quelle est la priorité principale du mariage ?',
        options: [
          'L\'amour romantique passionné',
          'L\'alliance entre familles et la stabilité',
          'La beauté physique',
          'La passion sexuelle'
        ],
        correct: 1
      },
      {
        question: 'Quel est le problème principal du modèle "amour-passion" ?',
        options: [
          'Il nie complètement les sentiments',
          'Il crée des attentes irréalistes difficiles à maintenir',
          'Il est trop rigide',
          'Il implique trop la famille'
        ],
        correct: 1
      },
      {
        question: 'Pourquoi beaucoup de jeunes malgaches vivent-ils un "double standard" ?',
        options: [
          'Par paresse',
          'Parce qu\'ils mentent naturellement',
          'Parce qu\'ils sont coincés entre attentes familiales et désirs personnels',
          'Parce que c\'est la mode'
        ],
        correct: 2
      }
    ]
  },
  'drague-amour': {
    title: 'Distinction Drague vs Amour',
    duration: '12 min',
    description: 'Deux choses bien différentes',
    sections: [
      {
        title: 'La Confusion Courante',
        content: `<p>Beaucoup de jeunes confondent la <strong>drague</strong> (l'art de séduire pour obtenir une relation, souvent sexuelle) avec <strong>l'amour</strong> (un sentiment d'attachement profond).</p>
        <div class="info-box">
          <strong>⚠️ Piège courant</strong>
          <p>Quelqu'un peut être très doué en drague (compliments, attention, promesses) sans ressentir aucun amour réel. La drague est une compétence, pas un sentiment.</p>
        </div>`
      },
      {
        title: 'Caractéristiques de la Drague',
        content: `<ul>
          <li>Objectif à court terme (obtenir attention, sexe, validation)</li>
          <li>Comportement calculé et stratégique</li>
          <li>Compliments exagérés et promesses rapides</li>
          <li>Insistance sur l'apparence physique</li>
          <li>Disparaît après avoir obtenu ce qu'il/elle voulait</li>
        </ul>`
      },
      {
        title: 'Caractéristiques de l\'Amour Authentique',
        content: `<ul>
          <li>Se développe progressivement dans le temps</li>
          <li>Intérêt pour la personne dans sa globalité</li>
          <li>Acceptation des défauts et imperfections</li>
          <li>Engagement et constance dans le temps</li>
          <li>Volonté de compromis et d'efforts mutuels</li>
        </ul>`
      }
    ],
    quiz: [
      {
        question: 'Quelle est la différence principale entre drague et amour ?',
        options: [
          'Il n\'y en a pas, c\'est la même chose',
          'La drague est une stratégie à court terme, l\'amour se construit dans le temps',
          'La drague est pour les hommes, l\'amour pour les femmes',
          'L\'amour est plus physique'
        ],
        correct: 1
      }
    ]
  }
};

// Test data
const testsData = {
  'lucidite': {
    title: 'Test de Lucidité Amoureuse',
    questions: [
      {
        question: 'Tu es attiré(e) par quelqu\'un. Quelle est ta première réaction ?',
        options: [
          'Je pense qu\'il/elle est "l\'âme sœur"',
          'J\'observe si nous sommes compatibles au-delà de l\'attraction',
          'Je me lance immédiatement dans une relation',
          'Je crois que l\'amour surmontera tous les obstacles'
        ],
        lucidite_score: [0, 5, 1, 0]
      },
      {
        question: 'Comment vois-tu la passion amoureuse initiale ?',
        options: [
          'C\'est le vrai amour qui durera toujours',
          'C\'est une phase temporaire basée sur des hormones',
          'Si elle diminue, la relation est finie',
          'Elle doit être constante pour que ce soit de l\'amour'
        ],
        lucidite_score: [0, 5, 1, 0]
      },
      {
        question: 'Ton/ta partenaire te demande de couper contact avec tous tes ami(e)s du sexe opposé. Tu penses :',
        options: [
          'C\'est normal, c\'est une preuve d\'amour',
          'C\'est un signe de contrôle toxique, je refuse',
          'Je le fais pour lui/elle faire plaisir',
          'C\'est de la jalousie mais c\'est mignon'
        ],
        lucidite_score: [0, 5, 1, 0]
      },
      {
        question: 'Sur Facebook, ton/ta partenaire surveille toutes tes publications et likes. Tu réagis comment ?',
        options: [
          'C\'est normal, c\'est parce qu\'il/elle m\'aime',
          'C\'est du contrôle abusif, je pose des limites',
          'Je cache mes activités pour éviter les disputes',
          'Je trouve ça flatteur'
        ],
        lucidite_score: [0, 5, 1, 0]
      },
      {
        question: 'Comment comprends-tu l\'origine de l\'attraction amoureuse ?',
        options: [
          'C\'est magique et mystérieux',
          'C\'est un mélange de biologie, culture et choix personnel',
          'C\'est uniquement du destin',
          'C\'est purement physique'
        ],
        lucidite_score: [0, 5, 0, 2]
      }
    ]
  }
};

// RENDER NAVIGATION - ALWAYS SAME
function renderNav(activePageId) {
  // Find nav containers
  const navContainers = ['mainNav', 'modulesNav', 'moduleDetailNav', 'evaluationNav', 'testNav', 'profileNav', 'mythsNav', 'conseilsNav', 'eventsNav', 'aboutNav', 'resourcesNav', 'privacyNav'];
  
  navContainers.forEach(containerId => {
    const nav = document.getElementById(containerId);
    if (nav) {
      const activeItem = NAV_ITEMS.find(item => item.page === activePageId);
      nav.innerHTML = NAV_ITEMS.map(item => `
        <li>
          <a href="#" 
             onclick="showSection('${item.id}'); return false;" 
             class="nav-link ${item.page === activePageId ? 'active' : ''}"
             aria-current="${item.page === activePageId ? 'page' : 'false'}">
            ${item.icon} ${item.label}
          </a>
        </li>
      `).join('');
    }
  });
}

// CENTRAL SHOW SECTION LOGIC
function showSection(sectionId) {
  // Find the page for this section
  const navItem = NAV_ITEMS.find(item => item.id === sectionId);
  if (!navItem) return;
  
  const pageId = navItem.page;
  
  // Show the page
  showPage(pageId);
  
  // ALWAYS scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Navigation functions
function showPage(pageId) {
  // Auto-scroll to top with smooth behavior
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
  
  // Hide all pages
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });
  
  // Show/hide sticky header with emergency banner
  const stickyHeader = document.getElementById('stickyHeader');
  if (stickyHeader) {
    if (pageId === 'landing-page' || pageId === 'onboarding-page') {
      stickyHeader.style.display = 'none';
    } else {
      stickyHeader.style.display = 'block';
    }
  }
  
  // Show target page
  const targetPage = document.getElementById(pageId);
  if (targetPage) {
    targetPage.classList.add('active');
    
    // Render navigation for this page
    renderNav(pageId);
    
    // Load page-specific content
    if (pageId === 'dashboard-page') {
      loadDashboard();
    } else if (pageId === 'modules-page') {
      loadModulesPage();
    } else if (pageId === 'profile-page') {
      loadProfilePage();
    } else if (pageId === 'myths-page') {
      loadMyths();
    } else if (pageId === 'conseils-page') {
      loadConseils();
    } else if (pageId === 'events-page') {
      loadEvents();
    } else if (pageId === 'resources-page') {
      // Resources page is static, no loading needed
    } else if (pageId === 'privacy-page') {
      // Privacy page is static, no loading needed
    }
  }
}

function showOnboarding() {
  showPage('onboarding-page');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Initialize app on load
document.addEventListener('DOMContentLoaded', function() {
  console.log('1. Page loaded');
  
  // Initialize state if needed
  if (!appState.user.genre) {
    console.log('2. No user data, staying on landing');
  } else {
    console.log('2. State hydrated:', appState);
  }
  
  // Setup start button event listener
  const startBtn = document.getElementById('startBtn');
  if (startBtn) {
    startBtn.addEventListener('click', function() {
      console.log('Start button clicked');
      showPage('onboarding-page');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  
  // Onboarding form
  const onboardingForm = document.getElementById('onboarding-form');
  if (onboardingForm) {
    onboardingForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      console.log('Onboarding form submitted');
      
      // Get form values
      const formData = new FormData(e.target);
      appState.user.genre = formData.get('genre');
      appState.user.statut = formData.get('statut');
      appState.user.age = formData.get('age');
      
      console.log('User data saved:', appState.user);
      
      // Navigate to dashboard via section
      showSection('accueil');
      console.log('Navigating to accueil');
    });
  }
  
  // Initialize conseils form if exists
  const conseilsForm = document.getElementById('conseils-form');
  if (conseilsForm) {
    conseilsForm.addEventListener('submit', handleConseilsSubmit);
  }
  
  console.log('3. Initialization complete');
});

// Handle conseils form submission
function handleConseilsSubmit(e) {
  e.preventDefault();
  
  const formData = new FormData(e.target);
  const question = formData.get('question');
  
  // Validate question length
  if (question.length < 50) {
    alert('Ta question doit contenir au moins 50 caractères.');
    return;
  }
  
  if (question.length > 2000) {
    alert('Ta question ne doit pas dépasser 2000 caractères.');
    return;
  }
  
  appState.submittedQuestions.push({
    question: question,
    statut: formData.get('statut'),
    email: formData.get('email'),
    anonyme: formData.get('anonyme') === 'on',
    publication: formData.get('publication') === 'on',
    date: new Date().toISOString()
  });
  
  e.target.style.display = 'none';
  document.getElementById('conseils-confirmation').style.display = 'block';
}



// V3.5 SIMPLIFIED ACCUEIL - Dashboard functions
function loadDashboard() {
  console.log('=== RENDER V3.5 SIMPLIFIED ACCUEIL ===');
  
  // Set welcome greeting based on profile
  initAccueil();
  
  // Render progress bars
  renderProgressBars();
  
  console.log('✅ V3.5 Accueil loaded successfully');
}

function renderProgressBars() {
  const container = document.getElementById('progressDisplay');
  if (!container) return;
  
  const dimensions = [
    { key: 'lucidite', label: '💡 Lucidité Amoureuse', icon: '💡' },
    { key: 'ethique', label: '⚖️ Éthique Relationnelle', icon: '⚖️' },
    { key: 'toxicite', label: '🛡️ Détection de Toxicité', icon: '🛡️' },
    { key: 'communication', label: '💬 Communication Saine', icon: '💬' },
    { key: 'conflits', label: '🔥 Gestion de Conflits', icon: '🔥' },
    { key: 'estime', label: '❤️ Estime de Soi', icon: '❤️' },
    { key: 'maturite', label: '🎯 Maturité Émotionnelle', icon: '🎯' }
  ];
  
  let html = '';
  
  dimensions.forEach(dim => {
    const score = appState.progress[dim.key] || 0;
    html += `
      <div class="progress-bar-item">
        <div class="progress-bar-label">
          <span>${dim.label}</span>
          <span>${score}/100</span>
        </div>
        <div class="progress-bar">
          <div class="progress-bar-fill" style="width: ${score}%;"></div>
        </div>
      </div>
    `;
  });
  
  // Add overall score
  const overallScore = Math.round(
    Object.values(appState.progress).reduce((a, b) => a + b, 0) / 7
  );
  
  html = `
    <div style="text-align: center; margin-bottom: 20px; padding-bottom: 20px; border-bottom: 2px solid #E8D5F2;">
      <h3 style="margin: 0 0 8px 0; color: #E85B8A; font-size: 24px;">${overallScore}/100</h3>
      <p style="margin: 0; color: #7F8C8D; font-size: 14px;">Maturité Relationnelle Globale</p>
    </div>
  ` + html;
  
  container.innerHTML = html;
}

function initAccueil() {
  // Set welcome greeting based on profile
  const greeting = document.getElementById('welcomeGreeting');
  if (greeting && appState.user && appState.user.genre) {
    greeting.textContent = `Bienvenue ${appState.user.genre}! Prêt(e) à explorer et comprendre l'amour ?`;
  }
}

function updateProgress() {
  const totalModules = Object.values(modulesData).flat().length;
  const completedCount = appState.completedModules.length;
  const progressPercent = Math.round((completedCount / totalModules) * 100);
  const oldScore = appState.lucidityScore || 0;
  
  document.getElementById('progress-value').textContent = `${progressPercent}/100`;
  document.getElementById('progress-fill').style.width = `${progressPercent}%`;
  document.getElementById('completed-modules').textContent = completedCount;
  document.getElementById('total-modules').textContent = totalModules;
  
  // Animate score increase
  if (progressPercent > oldScore) {
    animateScoreIncrease(oldScore, progressPercent);
  }
  
  appState.lucidityScore = progressPercent;
}

// Update dimensional progress and donut chart
function updateDimensionalProgress() {
  // Update each dimension
  Object.keys(appState.dimensions).forEach(dim => {
    const score = appState.dimensions[dim];
    const scoreEl = document.getElementById(`score-${dim}`);
    const fillEl = document.getElementById(`fill-${dim}`);
    
    if (scoreEl) scoreEl.textContent = `${score}%`;
    if (fillEl) fillEl.style.width = `${score}%`;
  });
  
  // Calculate global score (average)
  const scores = Object.values(appState.dimensions);
  const globalScore = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
  
  const globalScoreEl = document.getElementById('global-score');
  if (globalScoreEl) globalScoreEl.textContent = `${globalScore}%`;
  
  // Draw donut chart
  drawDonutChart(globalScore);
}

function drawDonutChart(percentage) {
  const canvas = document.getElementById('maturity-donut');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const radius = 80;
  const lineWidth = 20;
  
  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // Background circle
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
  ctx.strokeStyle = 'rgba(123, 75, 168, 0.1)';
  ctx.lineWidth = lineWidth;
  ctx.stroke();
  
  // Progress arc
  const startAngle = -Math.PI / 2;
  const endAngle = startAngle + (2 * Math.PI * percentage / 100);
  
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, '#E85B8A');
  gradient.addColorStop(1, '#7B4BA8');
  
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, startAngle, endAngle);
  ctx.strokeStyle = gradient;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.stroke();
}

function animateScoreIncrease(from, to) {
  const element = document.getElementById('progress-value');
  if (!element) return;
  
  const duration = 1000;
  const steps = 30;
  const increment = (to - from) / steps;
  let current = from;
  let step = 0;
  
  const interval = setInterval(() => {
    step++;
    current += increment;
    if (step >= steps) {
      current = to;
      clearInterval(interval);
    }
    element.textContent = `${Math.round(current)}/100`;
  }, duration / steps);
}

// OLD VERSION - NOT USED IN V3.4
function loadRecommendedModules_OLD() {
  console.log('⚠️ OLD loadRecommendedModules called - should use loadDashboard instead');
  const container = document.getElementById('recommended-modules');
  if (!container) {
    console.error('Container #recommended-modules not found!');
    return;
  }
  
  console.log('Loading recommended modules...');
  
  // Use TEST_MODULES to verify rendering works
  const allModules = TEST_MODULES;
  
  // Get weakest dimension from current state
  const dimensions = Object.entries(appState.dimensions);
  const weakestDim = dimensions.length > 0 
    ? dimensions.reduce((min, curr) => curr[1] < min[1] ? curr : min)[0]
    : 'lucidite';
  
  console.log('Weakest dimension:', weakestDim);
  
  // Filter recommended by weakest dimension (or just take first 3)
  const recommended = allModules
    .filter(m => m.dimensions && m.dimensions.includes(weakestDim))
    .slice(0, 3);
  
  console.log('Recommended modules:', recommended.length);
  
  // If no match, just take first 3
  const modulesToShow = recommended.length > 0 ? recommended : allModules.slice(0, 3);
  
  container.innerHTML = modulesToShow.length > 0 
    ? modulesToShow.map(mod => createModuleCardFromTest(mod)).join('')
    : '<p style="color: #7F8C8D; padding: 20px;">Aucun module recommandé pour le moment.</p>';
  
  console.log('Recommended modules rendered:', container.innerHTML.length, 'chars');
}

// OLD VERSION - NOT USED IN V3.4 SIMPLIFIED
function loadModulesByTier_OLD(tier, containerId) {
  console.log('⚠️ OLD loadModulesByTier called - V3.4 uses simplified approach');
  const container = document.getElementById(containerId);
  if (!container) {
    console.error(`Container #${containerId} not found!`);
    return;
  }
  
  console.log(`Loading tier ${tier} into ${containerId}`);
  
  // Use TEST_MODULES and filter by tier name
  const tierModules = TEST_MODULES.filter(m => {
    if (tier === 'tier0') return m.tier === 'Fondations';
    if (tier === 'tier1a') return m.tier === '1A - Célibataires';
    if (tier === 'tier1b') return m.tier === '1B - Expériences';
    if (tier === 'tier2a') return m.tier === '2A - Couples';
    if (tier === 'tier2b') return m.tier === '2B - Couples Sains';
    return false;
  });
  
  console.log(`Found ${tierModules.length} modules for tier ${tier}`);
  
  container.innerHTML = tierModules.length > 0
    ? tierModules.map(module => createModuleCardFromTest(module)).join('')
    : '<p style="color: #7F8C8D; padding: 20px;">Aucun module disponible dans cette catégorie.</p>';
}

function createModuleCard(module) {
  const isCompleted = appState.completedModules.includes(module.id);
  const completedClass = isCompleted ? 'completed' : '';
  
  return `
    <div class="module-card ${completedClass}" onclick="openModule('${module.id}')">
      <div class="module-header">
        <span class="module-duration">${module.duration}</span>
      </div>
      <h4 class="module-title">${module.title}</h4>
      <p class="module-description">${module.description}</p>
    </div>
  `;
}

// Create module card from TEST_MODULES format
function createModuleCardFromTest(mod) {
  const isCompleted = appState.completedModules.includes(mod.id);
  const completedClass = isCompleted ? 'completed' : '';
  
  return `
    <div class="module-card ${completedClass}" onclick="openModule('${mod.id}')">
      <div class="module-header">
        <span class="module-icon">${mod.icon}</span>
        <span class="module-tier" style="display: inline-block; padding: 4px 8px; background: rgba(123, 75, 168, 0.1); border-radius: 6px; font-size: 12px; color: var(--violet-profond);">${mod.tier}</span>
      </div>
      <h4 class="module-title">${mod.title}</h4>
      <p class="module-description">${mod.description}</p>
      <div class="module-meta">
        <span class="module-duration">⏱️ ${mod.duration}</span>
        ${isCompleted ? '<span class="badge-complete" style="background: #52C77A; color: white; padding: 4px 8px; border-radius: 6px; font-size: 12px;">✓ Complété</span>' : ''}
      </div>
    </div>
  `;
}

function openModule(moduleId) {
  appState.currentModule = moduleId;
  const content = moduleContent[moduleId];
  
  if (!content) {
    alert('Ce module n\'est pas encore disponible.');
    return;
  }
  
  showPage('module-detail-page');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  renderModuleContent(content, moduleId);
}

function renderModuleContent(content, moduleId) {
  const container = document.getElementById('module-content');
  
  const sectionsHtml = content.sections.map(section => `
    <div class="module-section">
      <h3 class="section-title">${section.title}</h3>
      <div class="section-content">${section.content}</div>
    </div>
  `).join('');
  
  const quizHtml = content.quiz ? `
    <div class="quiz-section" id="module-quiz">
      <h3>Quiz de Compréhension</h3>
      <p>Teste ta compréhension de ce module</p>
      <div id="quiz-questions"></div>
      <div class="quiz-actions">
        <button class="btn btn--primary" onclick="submitModuleQuiz()">Soumettre mes réponses</button>
      </div>
      <div id="quiz-result" class="quiz-result" style="display: none;"></div>
    </div>
  ` : '';
  
  const engagementBtn = `
    <div style="margin-top: 32px; padding: 24px; background: linear-gradient(135deg, rgba(255, 184, 77, 0.1) 0%, rgba(232, 91, 138, 0.1) 100%); border-radius: 12px; border: 2px solid #FFB84D;">
      <h3 style="margin-bottom: 12px;">💼 Mon Engagement</h3>
      <p style="margin-bottom: 16px;">Les connaissances ne valent rien sans action. Prends un engagement concret cette semaine.</p>
      <button class="btn btn--primary" onclick="openEngagementModal('${moduleId}')">Créer mon engagement</button>
    </div>
  `;
  
  window.scrollTo({ top: 0, behavior: 'smooth' });
  
  container.innerHTML = `
    <button class="btn btn--secondary module-back" onclick="showSection('accueil'); return false;">
      ← Retour aux modules
    </button>
    <div class="module-detail-header">
      <h1 class="module-detail-title">${content.title}</h1>
      <div class="module-meta">
        <span>⏱️ ${content.duration}</span>
        <span>📖 ${content.sections.length} sections</span>
      </div>
      <p>${content.description}</p>
    </div>
    ${sectionsHtml}
    ${engagementBtn}
    ${quizHtml}
  `;
  
  if (content.quiz) {
    renderQuiz(content.quiz, moduleId);
  }
}

function renderQuiz(quiz, moduleId) {
  const container = document.getElementById('quiz-questions');
  
  container.innerHTML = quiz.map((q, index) => `
    <div class="quiz-question">
      <p class="quiz-question-text"><strong>Question ${index + 1}:</strong> ${q.question}</p>
      <div class="quiz-options">
        ${q.options.map((option, optIndex) => `
          <label class="quiz-option" data-question="${index}" data-option="${optIndex}">
            <input type="radio" name="question-${index}" value="${optIndex}">
            ${option}
          </label>
        `).join('')}
      </div>
    </div>
  `).join('');
  
  // Add click handlers to options
  container.querySelectorAll('.quiz-option').forEach(option => {
    option.addEventListener('click', function() {
      const questionIndex = this.dataset.question;
      // Remove selected class from siblings
      container.querySelectorAll(`[data-question="${questionIndex}"]`).forEach(opt => {
        opt.classList.remove('selected');
      });
      // Add selected class to this option
      this.classList.add('selected');
      // Check the radio
      this.querySelector('input').checked = true;
    });
  });
}

function submitModuleQuiz() {
  const moduleId = appState.currentModule;
  const content = moduleContent[moduleId];
  const quiz = content.quiz;
  
  let score = 0;
  let allAnswered = true;
  
  quiz.forEach((q, index) => {
    const selected = document.querySelector(`input[name="question-${index}"]:checked`);
    if (!selected) {
      allAnswered = false;
    } else if (parseInt(selected.value) === q.correct) {
      score++;
    }
  });
  
  if (!allAnswered) {
    alert('Merci de répondre à toutes les questions !');
    return;
  }
  
  // Mark correct/incorrect
  quiz.forEach((q, index) => {
    const selected = document.querySelector(`input[name="question-${index}"]:checked`);
    if (selected) {
      const optionElement = selected.closest('.quiz-option');
      if (parseInt(selected.value) === q.correct) {
        optionElement.classList.add('correct');
      } else {
        optionElement.classList.add('incorrect');
        // Also highlight the correct answer
        const correctOption = document.querySelector(`[data-question="${index}"][data-option="${q.correct}"]`);
        if (correctOption) correctOption.classList.add('correct');
      }
    }
  });
  
  const percentage = Math.round((score / quiz.length) * 100);
  const passed = percentage >= 60;
  
  // Save score
  appState.quizScores[moduleId] = { score: percentage, passed };
  
  // Mark module as completed if passed
  if (passed && !appState.completedModules.includes(moduleId)) {
    appState.completedModules.push(moduleId);
    // Update dimensional progress based on module
    updateDimensionForModule(moduleId);
    // Trigger celebration animation
    triggerCelebration();
  }
  
  // Show result
  const resultDiv = document.getElementById('quiz-result');
  resultDiv.style.display = 'block';
  resultDiv.innerHTML = `
    <div class="quiz-score">${percentage}%</div>
    <p><strong>${passed ? '🎉 Bravo !' : '💪 Continue tes efforts'}</strong></p>
    <p>Tu as répondu correctement à ${score} questions sur ${quiz.length}.</p>
    ${passed ? '<p>Ce module est maintenant marqué comme terminé !</p>' : '<p>Relis le contenu et réessaie pour atteindre 60%.</p>'}
    <div style="margin-top: 20px;">
      <button class="btn btn--primary" onclick="showSection('accueil'); return false;">Retour au tableau de bord</button>
      ${!passed ? '<button class="btn btn--secondary" onclick="location.reload()">Réessayer</button>' : ''}
    </div>
  `;
  
  // Scroll to result
  resultDiv.scrollIntoView({ behavior: 'smooth' });
  
  // Add feedback widget
  if (passed) {
    addFeedbackWidget(resultDiv);
  }
}

function updateDimensionForModule(moduleId) {
  // Map modules to dimensions
  const dimensionMap = {
    'bio101': 'lucidite',
    'constructions': 'lucidite',
    'facebook': 'lucidite',
    'drague-amour': 'communication',
    'saine-attirance': 'maturite',
    'deconstruction': 'lucidite',
    'cycles-toxiques': 'toxicite',
    'estime-soi': 'estime',
    'reconnaitre-toxicite': 'toxicite',
    'drapeaux-facebook': 'toxicite',
    'confiance-controle': 'ethique',
    'authenticite': 'communication',
    'au-dela': 'maturite'
  };
  
  const dimension = dimensionMap[moduleId];
  if (dimension) {
    appState.progress[dimension] = Math.min(100, appState.progress[dimension] + 15);
  }
  
  // Also increase all by a small amount
  Object.keys(appState.progress).forEach(dim => {
    if (dim !== dimension) {
      appState.progress[dim] = Math.min(100, appState.progress[dim] + 3);
    }
  });
}

function addFeedbackWidget(container) {
  const feedbackDiv = document.createElement('div');
  feedbackDiv.className = 'feedback-widget';
  feedbackDiv.innerHTML = `
    <span>Ce module t'a aidé ?</span>
    <span class="feedback-emoji" onclick="submitFeedback('happy')" title="Très utile">😊</span>
    <span class="feedback-emoji" onclick="submitFeedback('neutral')" title="Correct">😐</span>
    <span class="feedback-emoji" onclick="submitFeedback('sad')" title="Peu utile">😞</span>
  `;
  container.appendChild(feedbackDiv);
}

function submitFeedback(type) {
  const emojis = { happy: '😊', neutral: '😐', sad: '😞' };
  alert(`Merci pour ton retour ${emojis[type]} ! Cela nous aide à améliorer la plateforme.`);
}

// Engagement modal
function openEngagementModal(moduleId) {
  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  modal.innerHTML = `
    <div class="modal-content" style="position: relative;">
      <button class="modal-close" onclick="closeEngagementModal()">×</button>
      <div class="modal-header">
        <h2>💼 Mon Engagement Personnel</h2>
        <p>Prends un engagement concret pour cette semaine. Petit mais réalisable.</p>
      </div>
      <form id="engagement-form">
        <div class="form-group">
          <label class="form-label">Je m'engage à... *</label>
          <textarea name="engagement" class="form-control" rows="4" placeholder="Exemple: Parler à mon/ma partenaire de mes besoins cette semaine" required></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Date limite</label>
          <input type="date" name="deadline" class="form-control" required>
        </div>
        <div class="form-group">
          <label class="checkbox-label">
            <input type="checkbox" name="reminder">
            <span>Me rappeler par notification (bientôt disponible)</span>
          </label>
        </div>
        <button type="submit" class="btn btn--primary btn--full-width">Confirmer mon engagement</button>
      </form>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  // Set min date to today
  const dateInput = modal.querySelector('input[type="date"]');
  const today = new Date().toISOString().split('T')[0];
  dateInput.min = today;
  dateInput.value = today;
  
  // Handle form submission
  modal.querySelector('#engagement-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    const engagement = {
      id: Date.now(),
      moduleId: moduleId,
      text: formData.get('engagement'),
      deadline: formData.get('deadline'),
      reminder: formData.get('reminder') === 'on',
      createdAt: new Date().toISOString(),
      completed: false
    };
    
    appState.engagements.push(engagement);
    
    closeEngagementModal();
    alert('✅ Engagement créé ! Tu peux le suivre dans ton profil.');
  });
}

function closeEngagementModal() {
  const modal = document.querySelector('.modal-overlay');
  if (modal) modal.remove();
}

// Celebration animation function
function triggerCelebration() {
  const colors = ['#E85B8A', '#7B4BA8', '#2D9CFF', '#FFB84D', '#52C77A'];
  const particleCount = 30;
  
  for (let i = 0; i < particleCount; i++) {
    setTimeout(() => {
      createParticle(colors[Math.floor(Math.random() * colors.length)]);
    }, i * 30);
  }
}

function createParticle(color) {
  const particle = document.createElement('div');
  particle.style.position = 'fixed';
  particle.style.width = '10px';
  particle.style.height = '10px';
  particle.style.borderRadius = '50%';
  particle.style.backgroundColor = color;
  particle.style.left = Math.random() * window.innerWidth + 'px';
  particle.style.top = '-20px';
  particle.style.pointerEvents = 'none';
  particle.style.zIndex = '9999';
  particle.style.boxShadow = `0 0 10px ${color}`;
  
  document.body.appendChild(particle);
  
  const duration = 2000 + Math.random() * 1000;
  const targetY = window.innerHeight + 20;
  const rotation = Math.random() * 360;
  
  particle.animate([
    { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
    { transform: `translateY(${targetY}px) rotate(${rotation}deg)`, opacity: 0 }
  ], {
    duration: duration,
    easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
  });
  
  setTimeout(() => {
    particle.remove();
  }, duration);
}

// Modules page
function loadModulesPage() {
  const container = document.getElementById('all-modules-list');
  if (!container) return;
  
  const allModules = Object.values(modulesData).flat();
  
  const html = `
    <div class="module-category">
      <div class="modules-grid">
        ${allModules.map(module => createModuleCard(module)).join('')}
      </div>
    </div>
  `;
  
  container.innerHTML = html;
}

function filterModules(filter) {
  // Update active filter button
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  event.target.classList.add('active');
  
  const allModules = Object.values(modulesData).flat();
  let filteredModules = allModules;
  
  if (filter === 'completed') {
    filteredModules = allModules.filter(m => appState.completedModules.includes(m.id));
  } else if (filter === 'in-progress') {
    filteredModules = allModules.filter(m => !appState.completedModules.includes(m.id));
  }
  
  const container = document.getElementById('all-modules-list');
  container.innerHTML = `
    <div class="module-category">
      <div class="modules-grid">
        ${filteredModules.length > 0 ? filteredModules.map(module => createModuleCard(module)).join('') : '<p class="text-muted">Aucun module dans cette catégorie</p>'}
      </div>
    </div>
  `;
}

// Tests & Evaluation
function startTest(testType) {
  const test = testsData[testType];
  if (!test) {
    alert('Ce test n\'est pas encore disponible.');
    return;
  }
  
  showPage('test-page');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  renderTest(test, testType);
}

function renderTest(test, testType) {
  const container = document.getElementById('test-content');
  
  const questionsHtml = test.questions.map((q, index) => `
    <div class="quiz-question">
      <p class="quiz-question-text"><strong>Question ${index + 1}/${test.questions.length}:</strong> ${q.question}</p>
      <div class="quiz-options">
        ${q.options.map((option, optIndex) => `
          <label class="quiz-option" data-question="${index}" data-option="${optIndex}">
            <input type="radio" name="test-question-${index}" value="${optIndex}">
            ${option}
          </label>
        `).join('')}
      </div>
    </div>
  `).join('');
  
  container.innerHTML = `
    <button class="btn btn--secondary module-back" onclick="showSection('tests'); return false;">
      ← Retour aux tests
    </button>
    <h1>${test.title}</h1>
    <p class="page-intro">Réponds honnêtement à toutes les questions pour obtenir un résultat précis.</p>
    <div class="quiz-section">
      ${questionsHtml}
      <div class="quiz-actions">
        <button class="btn btn--primary" onclick="submitTest('${testType}')">Voir mes résultats</button>
      </div>
    </div>
  `;
  
  // Add click handlers
  container.querySelectorAll('.quiz-option').forEach(option => {
    option.addEventListener('click', function() {
      const questionIndex = this.dataset.question;
      container.querySelectorAll(`[data-question="${questionIndex}"]`).forEach(opt => {
        opt.classList.remove('selected');
      });
      this.classList.add('selected');
      this.querySelector('input').checked = true;
    });
  });
}

function submitTest(testType) {
  const test = testsData[testType];
  let totalScore = 0;
  let allAnswered = true;
  
  test.questions.forEach((q, index) => {
    const selected = document.querySelector(`input[name="test-question-${index}"]:checked`);
    if (!selected) {
      allAnswered = false;
    } else {
      const optionIndex = parseInt(selected.value);
      if (q.lucidite_score) {
        totalScore += q.lucidite_score[optionIndex];
      }
    }
  });
  
  if (!allAnswered) {
    alert('Merci de répondre à toutes les questions !');
    return;
  }
  
  const maxScore = test.questions.reduce((sum, q) => {
    return sum + Math.max(...(q.lucidite_score || [0]));
  }, 0);
  
  const percentage = Math.round((totalScore / maxScore) * 100);
  
  // Save score
  appState.testScores[testType] = percentage;
  
  // Trigger celebration for good scores
  if (percentage >= 70) {
    triggerCelebration();
  }
  
  // Show results
  showPage('evaluation-page');
  displayTestResults(testType, percentage);
}

function displayTestResults(testType, score) {
  const resultsSection = document.getElementById('test-results-section');
  const resultsContent = document.getElementById('test-results-content');
  
  let interpretation = '';
  let recommendations = [];
  
  if (testType === 'lucidite') {
    if (score >= 80) {
      interpretation = 'Excellente lucidité ! Tu as une compréhension solide des mécanismes de l\'amour.';
      recommendations = ['Continue d\'approfondir avec les modules avancés', 'Partage tes connaissances avec tes pairs'];
    } else if (score >= 60) {
      interpretation = 'Bonne base de lucidité. Tu comprends les concepts mais peux encore progresser.';
      recommendations = ['Révise les modules Tier 0', 'Pratique l\'application de ces concepts dans la vraie vie'];
    } else if (score >= 40) {
      interpretation = 'Lucidité en développement. Continue ton parcours d\'apprentissage.';
      recommendations = ['Reprends les modules de fondation', 'Prends le temps de bien assimiler chaque concept'];
    } else {
      interpretation = 'La lucidité amoureuse demande du travail. C\'est normal, c\'est un processus !';
      recommendations = ['Commence par le module Biologie de l\'Amour 101', 'Prends ton temps, il n\'y a pas d\'urgence'];
    }
  }
  
  resultsContent.innerHTML = `
    <div class="test-score-display">
      <div class="test-score-value">${score}</div>
      <div class="test-score-label">Score de Lucidité</div>
    </div>
    <div class="test-interpretation">
      <h3>Interprétation</h3>
      <p>${interpretation}</p>
    </div>
    <div class="test-recommendations">
      <h3>Recommandations</h3>
      <ul>
        ${recommendations.map(rec => `<li>${rec}</li>`).join('')}
      </ul>
    </div>
    <button class="btn btn--primary" onclick="showSection('accueil'); return false;">Retour au tableau de bord</button>
  `;
  
  resultsSection.style.display = 'block';
  resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Profile page
function loadProfilePage() {
  // Load profile info
  const profileInfo = document.getElementById('profile-info');
  if (profileInfo) {
    const statutLabels = {
      'celibataire-sans': 'Célibataire sans expérience',
      'celibataire-avec': 'Célibataire avec expériences passées',
      'couple-trad': 'En couple (relation traditionnelle)',
      'couple-ameliorer': 'En couple (cherche à améliorer)',
      'marie': 'Marié(e)'
    };
    
    profileInfo.innerHTML = `
      <div class="profile-field">
        <span class="profile-field-label">Genre</span>
        <span class="profile-field-value">${appState.user.genre || 'Non défini'}</span>
      </div>
      <div class="profile-field">
        <span class="profile-field-label">Statut relationnel</span>
        <span class="profile-field-value">${statutLabels[appState.user.statut] || 'Non défini'}</span>
      </div>
      <div class="profile-field">
        <span class="profile-field-label">Âge</span>
        <span class="profile-field-value">${appState.user.age || 'Non défini'} ans</span>
      </div>
    `;
  }
  
  // Update stats
  document.getElementById('stat-modules').textContent = appState.completedModules.length;
  document.getElementById('stat-tests').textContent = Object.keys(appState.testScores).length;
  document.getElementById('stat-score').textContent = appState.lucidityScore;
  
  // Load engagements
  displayEngagements();
  
  // Load badges
  const badgesGrid = document.getElementById('badges-grid');
  if (badgesGrid && appState.completedModules.length > 0) {
    const badges = [];
    
    if (appState.completedModules.length >= 3) {
      badges.push({ icon: '🌱', name: 'Explorateur' });
    }
    if (appState.completedModules.length >= 7) {
      badges.push({ icon: '🎓', name: 'Étudiant Assidu' });
    }
    if (appState.completedModules.length >= 15) {
      badges.push({ icon: '🏆', name: 'Maître de Lucidité' });
    }
    if (Object.keys(appState.testScores).length >= 1) {
      badges.push({ icon: '✅', name: 'Premier Test' });
    }
    
    if (badges.length > 0) {
      badgesGrid.innerHTML = badges.map(badge => `
        <div class="badge">
          <div class="badge-icon">${badge.icon}</div>
          <div class="badge-name">${badge.name}</div>
        </div>
      `).join('');
    } else {
      badgesGrid.innerHTML = '<p class="text-muted">Continue ton parcours pour débloquer des badges !</p>';
    }
  }
}

function displayEngagements() {
  // Add engagements section to profile
  const profileContainer = document.querySelector('#profile-page .profile-container');
  if (!profileContainer || appState.engagements.length === 0) return;
  
  const engagementsCard = document.createElement('div');
  engagementsCard.className = 'card';
  engagementsCard.innerHTML = `
    <div class="card__body">
      <h3>Mes Engagements</h3>
      <div class="engagements-list">
        ${appState.engagements.map(eng => `
          <div class="engagement-item" style="padding: 16px; background: ${eng.completed ? 'rgba(82, 199, 122, 0.1)' : 'rgba(232, 91, 138, 0.05)'}; border-radius: 8px; margin-bottom: 12px; border-left: 4px solid ${eng.completed ? '#52C77A' : '#E85B8A'};">
            <p style="font-weight: 600; margin-bottom: 8px;">${eng.text}</p>
            <p style="font-size: 14px; color: #7F8C8D; margin-bottom: 8px;">⏰ Deadline: ${new Date(eng.deadline).toLocaleDateString('fr-FR')}</p>
            ${!eng.completed ? `<button class="btn btn--sm btn--secondary" onclick="markEngagementCompleted(${eng.id})">Marquer comme fait</button>` : '<span style="color: #52C77A; font-weight: 600;">✅ Complété</span>'}
          </div>
        `).join('')}
      </div>
    </div>
  `;
  
  profileContainer.insertBefore(engagementsCard, profileContainer.firstChild.nextSibling);
}

function markEngagementCompleted(engagementId) {
  const engagement = appState.engagements.find(e => e.id === engagementId);
  if (engagement) {
    engagement.completed = true;
    triggerCelebration();
    loadProfilePage();
  }
}

// Myths page
function loadMyths() {
  const container = document.getElementById('myths-container');
  if (!container) return;
  
  const criticalHtml = `
    <div class="myth-category">
      <h2 class="myth-category-title">🔴 MYTHES CRITIQUES (Consentement, Abus, Contrôle)</h2>
      ${mythsData.critical.map(myth => createMythCard(myth, 'critical')).join('')}
    </div>
  `;
  
  const frequentHtml = `
    <div class="myth-category">
      <h2 class="myth-category-title">🟠 MYTHES FRÉQUENTS (Relations, Apparence)</h2>
      ${mythsData.frequent.map(myth => createMythCard(myth, 'frequent')).join('')}
    </div>
  `;
  
  const subtleHtml = `
    <div class="myth-category">
      <h2 class="myth-category-title">🟡 MYTHES SUBTILS (Émotions, Passion)</h2>
      ${mythsData.subtle.map(myth => createMythCard(myth, 'subtle')).join('')}
    </div>
  `;
  
  container.innerHTML = criticalHtml + frequentHtml + subtleHtml;
}

function createMythCard(myth, severity) {
  return `
    <div class="myth-card ${severity}">
      <h3 class="myth-title">${myth.title}</h3>
      
      <div class="myth-section">
        <div class="myth-section-title">❌ Ce qu'on te dit</div>
        <div class="myth-section-content">${myth.what_told}</div>
      </div>
      
      <div class="myth-section">
        <div class="myth-section-title">✅ La réalité</div>
        <div class="myth-section-content"><strong>${myth.reality}</strong></div>
      </div>
      
      <div class="myth-section">
        <div class="myth-section-title">💭 Pourquoi on y croit</div>
        <div class="myth-section-content">${myth.why_believe}</div>
      </div>
      
      <div class="myth-section">
        <div class="myth-section-title">⚠️ Signes d'alerte (Red Flags)</div>
        <div class="myth-section-content">
          <ul>
            ${myth.red_flags.map(flag => `<li>${flag}</li>`).join('')}
          </ul>
        </div>
      </div>
      
      <div class="myth-section">
        <div class="myth-section-title">🎯 Comment faire différemment</div>
        <div class="myth-section-content">${myth.how_different}</div>
      </div>
      
      <div class="myth-links">
        <button class="btn btn--sm btn--secondary" onclick="showPage('modules-page')">Voir les modules liés</button>
      </div>
    </div>
  `;
}

function openMythSubmission() {
  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  modal.innerHTML = `
    <div class="modal-content" style="position: relative;">
      <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button>
      <div class="modal-header">
        <h2>Soumettre un Mythe</h2>
        <p>Quel mythe as-tu entendu sur l'amour ?</p>
      </div>
      <form id="myth-submission-form">
        <div class="form-group">
          <label class="form-label">Le mythe que tu as entendu *</label>
          <textarea name="myth" class="form-control" rows="3" placeholder="Exemple: 'Un vrai homme ne pleure jamais'" required></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Où l'as-tu entendu ? (optionnel)</label>
          <input type="text" name="source" class="form-control" placeholder="Amis, famille, réseaux sociaux...">
        </div>
        <button type="submit" class="btn btn--primary btn--full-width">Soumettre</button>
      </form>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  modal.querySelector('#myth-submission-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    appState.submittedMyths.push({
      myth: formData.get('myth'),
      source: formData.get('source'),
      date: new Date().toISOString()
    });
    
    modal.remove();
    alert('✅ Merci ! Notre équipe va analyser ce mythe et créer une réponse.');
  });
}

// Conseils & FAQ page
function loadConseils() {
  loadFAQ();
  
  // Attach form handler if not already attached
  const form = document.getElementById('conseils-form');
  if (form && !form.dataset.handlerAttached) {
    form.addEventListener('submit', handleConseilsSubmit);
    form.dataset.handlerAttached = 'true';
  }
}

function resetConseilsForm() {
  const form = document.getElementById('conseils-form');
  const confirmation = document.getElementById('conseils-confirmation');
  
  if (form) {
    form.reset();
    form.style.display = 'block';
  }
  if (confirmation) {
    confirmation.style.display = 'none';
  }
}

function loadFAQ() {
  const container = document.getElementById('faq-container');
  if (!container) return;
  
  container.innerHTML = faqData.map(faq => `
    <div class="faq-card ${faq.severity}">
      <div class="faq-question">Q: ${faq.question}</div>
      <div class="faq-answer"><strong>R:</strong> ${faq.answer}</div>
      <span class="faq-category">${faq.category}</span>
    </div>
  `).join('');
}

// Events page
function loadEvents() {
  const container = document.getElementById('events-container');
  if (!container) return;
  
  container.innerHTML = `
    <div class="events-grid">
      ${eventsData.map(event => createEventCard(event)).join('')}
    </div>
  `;
}

function createEventCard(event) {
  const eventDate = new Date(event.date);
  const formattedDate = eventDate.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  
  return `
    <div class="event-card">
      <div class="event-header">
        <span class="event-date">📅 ${formattedDate}</span>
        <span class="event-format">${event.format.includes('ligne') ? '💻' : '🏛️'} ${event.format.split(' - ')[0]}</span>
      </div>
      <h3 class="event-title">${event.title}</h3>
      <div class="event-info">
        <span>⏰ ${event.time}</span>
        <span>⏱️ ${event.duration}</span>
        ${event.capacity ? `<span>👥 ${event.capacity} places</span>` : ''}
      </div>
      <p class="event-description">${event.description}</p>
      <button class="btn btn--primary btn--full-width" onclick="registerForEvent('${event.id}')">S'inscrire</button>
    </div>
  `;
}

function registerForEvent(eventId) {
  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  modal.innerHTML = `
    <div class="modal-content" style="position: relative;">
      <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button>
      <div class="modal-header">
        <h2>Inscription à l'événement</h2>
      </div>
      <form id="event-registration-form">
        <div class="form-group">
          <label class="form-label">Nom complet *</label>
          <input type="text" name="name" class="form-control" required>
        </div>
        <div class="form-group">
          <label class="form-label">Email *</label>
          <input type="email" name="email" class="form-control" required>
        </div>
        <div class="form-group">
          <label class="form-label">Téléphone (optionnel)</label>
          <input type="tel" name="phone" class="form-control">
        </div>
        <button type="submit" class="btn btn--primary btn--full-width">Confirmer l'inscription</button>
      </form>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  modal.querySelector('#event-registration-form').addEventListener('submit', function(e) {
    e.preventDefault();
    modal.remove();
    alert('✅ Inscription confirmée ! Tu recevras un email avec les détails.');
  });
}