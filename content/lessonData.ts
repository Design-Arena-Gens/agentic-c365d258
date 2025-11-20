export type Phrase = {
  turkish: string;
  phonetic: string;
  translation: string;
  context?: string;
};

export type Lesson = {
  slug: string;
  title: string;
  theme: string;
  description: string;
  goal: string;
  phrases: Phrase[];
  grammar?: {
    concept: string;
    explanation: string;
    tips: string[];
  };
  culturalTips?: string[];
  practicePrompts: {
    type: "multiple-choice" | "fill-in" | "order";
    prompt: string;
    options?: string[];
    answer: string | string[];
    explanation: string;
  }[];
};

export const lessons: Lesson[] = [
  {
    slug: "salutations",
    title: "Les salutations essentielles",
    theme: "Conversation",
    description:
      "Découvre comment saluer, te présenter et engager des conversations simples dès tes premières minutes en turc.",
    goal: "Être capable de dire bonjour, au revoir et de se présenter avec assurance.",
    phrases: [
      {
        turkish: "Merhaba",
        phonetic: "MEHR-ha-ba",
        translation: "Bonjour",
        context: "Formel et informel"
      },
      {
        turkish: "Günaydın",
        phonetic: "GUU-naa-dune",
        translation: "Bonjour (matin)"
      },
      {
        turkish: "Benim adım Clara",
        phonetic: "BEH-neem ah-dîm KLAA-rah",
        translation: "Je m'appelle Clara"
      },
      {
        turkish: "Tanıştığıma memnun oldum",
        phonetic: "Ta-nîch-tuh-um-a mem-noun ol-doom",
        translation: "Enchanté(e) de faire votre connaissance"
      }
    ],
    grammar: {
      concept: "Suffixe possessif -im/-ım",
      explanation:
        "En turc, on ajoute un suffixe pour indiquer la possession. Dans «Benim adım», «ad» signifie «nom» et le suffixe «-ım» indique «mon».",
      tips: [
        "Le suffixe change selon l'harmonie vocalique : -im, -ım, -um, -üm.",
        "Une voyelle de liaison peut apparaître si le mot se termine par une consonne difficile."
      ]
    },
    culturalTips: [
      "Les salutations turques sont souvent accompagnées d'un sourire chaleureux.",
      "Dans un contexte formel, utilise «Merhaba» plutôt que «Selam»."
    ],
    practicePrompts: [
      {
        type: "multiple-choice",
        prompt: "Comment dit-on «Enchanté(e)» en turc ?",
        options: [
          "İyi akşamlar",
          "Nasılsın?",
          "Tanıştığıma memnun oldum",
          "Hoş geldin"
        ],
        answer: "Tanıştığıma memnun oldum",
        explanation:
          "«Tanıştığıma memnun oldum» signifie littéralement «Je suis ravi de ta rencontre»."
      },
      {
        type: "fill-in",
        prompt: "Complète : Benim ____ Clara.",
        answer: "adım",
        explanation:
          "«Benim adım Clara» signifie «Mon nom est Clara.» Le mot «adım» est composé de «ad» (nom) + «-ım» (mon)."
      },
      {
        type: "order",
        prompt: "Réorganise pour dire «Bonjour le matin» : [Günaydın, Merhaba]",
        answer: ["Günaydın"],
        explanation:
          "«Günaydın» est utilisé le matin pour saluer. «Merhaba» est plus universel."
      }
    ]
  },
  {
    slug: "politesse-et-souhaits",
    title: "Formules de politesse et souhaits",
    theme: "Etiquette",
    description:
      "Apprends à remercier, t'excuser et formuler des souhaits pour interagir avec délicatesse.",
    goal: "Utiliser des formules de politesse adaptées aux situations quotidiennes.",
    phrases: [
      {
        turkish: "Teşekkür ederim",
        phonetic: "Teh-shehk-KUER eh-deh-reem",
        translation: "Merci",
        context: "Formel"
      },
      {
        turkish: "Rica ederim",
        phonetic: "Ree-djaa eh-deh-reem",
        translation: "Je vous en prie / De rien"
      },
      {
        turkish: "İyi yolculuklar",
        phonetic: "E-yee yohl-jou-look-lar",
        translation: "Bon voyage"
      },
      {
        turkish: "Geçmiş olsun",
        phonetic: "Getch-mish ol-soon",
        translation: "Prompt rétablissement",
        context: "Pour quelqu'un de malade"
      }
    ],
    grammar: {
      concept: "Formes verbales polies",
      explanation:
        "Les expressions figées comme «Teşekkür ederim» utilisent la forme verbale en -erim pour exprimer poliment «je fais».",
      tips: [
        "Le suffixe -im indique la première personne singulier.",
        "Tu peux abréger en «Teşekkürler» pour une forme plus informelle."
      ]
    },
    culturalTips: [
      "Les Turcs utilisent souvent des souhaits bienveillants pour de nombreuses situations.",
      "Dire «Afiyet olsun» («Bon appétit») est un réflexe culturel fort."
    ],
    practicePrompts: [
      {
        type: "multiple-choice",
        prompt: "Quelle expression signifie «Bon voyage» ?",
        options: ["Kolay gelsin", "İyi yolculuklar", "Hoş geldiniz", "Mutlu yıllar"],
        answer: "İyi yolculuklar",
        explanation:
          "«İyi yolculuklar» combine «iyi» (bon) et «yolculuk» (voyage) + suffixe pluriel pour exprimer un souhait."
      },
      {
        type: "fill-in",
        prompt: "Complète pour dire «Merci» : Teşekkür ____",
        answer: "ederim",
        explanation:
          "«Teşekkür ederim» est la forme polie. «Ederim» correspond au verbe «faire» conjugué à la première personne."
      },
      {
        type: "order",
        prompt: "Place les mots dans l'ordre pour répondre «Je t'en prie» : [ederim, Rica]",
        answer: ["Rica ederim"],
        explanation: "La formule standard est «Rica ederim»."
      }
    ]
  },
  {
    slug: "structure-de-phrase",
    title: "Structure des phrases",
    theme: "Grammaire",
    description:
      "Comprends l'ordre des mots sujet-objet-verbe et mise en pratique avec des phrases simples.",
    goal: "Construire des phrases affirmatives et interrogatives correctes.",
    phrases: [
      {
        turkish: "Ben Türkçe öğreniyorum",
        phonetic: "Ben TURK-tché uhr-eh-nee-yo-room",
        translation: "J'apprends le turc"
      },
      {
        turkish: "Sen kahve seviyor musun?",
        phonetic: "Sen kah-veh seh-vee-yor moo-soon",
        translation: "Est-ce que tu aimes le café ?"
      },
      {
        turkish: "O kitap okuyor",
        phonetic: "Oh kee-tap oh-koo-yor",
        translation: "Il/elle lit un livre"
      }
    ],
    grammar: {
      concept: "Ordre Sujet-Objet-Verbe (SOV)",
      explanation:
        "En turc, le verbe se place en fin de phrase. Les suffixes verbaux indiquent le sujet, ce qui permet parfois d'omettre le pronom.",
      tips: [
        "L'auxiliaire interrogatif «mı/mi/mu/mü» se place après le verbe ou l'élément à questionner.",
        "Les suffixes varient selon l'harmonie vocalique."
      ]
    },
    culturalTips: [
      "La prosodie descendante sur les questions fermées est naturelle en turc.",
      "Les Turcs apprécient les apprenants qui font l'effort d'utiliser les suffixes correctement."
    ],
    practicePrompts: [
      {
        type: "multiple-choice",
        prompt: "Quel est l'ordre correct pour «Tu manges du pain» ?",
        options: [
          "Ekmek yiyorsun sen",
          "Sen ekmek yiyorsun",
          "Sen yiyorsun ekmek",
          "Yiyorsun sen ekmek"
        ],
        answer: "Sen ekmek yiyorsun",
        explanation:
          "La structure standard est Sujet + Objet + Verbe. «Sen ekmek yiyorsun» suit SOV."
      },
      {
        type: "fill-in",
        prompt: "Complète pour dire «J'apprends le turc» : Ben Türkçe ____",
        answer: "öğreniyorum",
        explanation:
          "«Öğreniyorum» est la forme progressive du verbe apprendre pour «je»."
      },
      {
        type: "order",
        prompt:
          "Réorganise pour demander «Aimes-tu le café ?» : [kahve, seviyor, musun, Sen]",
        answer: ["Sen", "kahve", "seviyor", "musun"],
        explanation:
          "On place d'abord le sujet, puis l'objet, ensuite le verbe et enfin la particule interrogative."
      }
    ]
  }
];

export const studyRoadmap = [
  {
    title: "Fondations sonores",
    description:
      "Pratique l'alphabet turc, l'harmonie vocalique et les sons difficiles pour un accent naturel.",
    duration: "15 min / jour",
    focus: ["Alphabet", "Voyelles", "Accents toniques"]
  },
  {
    title: "Phrases de survie",
    description:
      "Mémorise 20 phrases clés pour les salutations, remerciements et situations courantes.",
    duration: "20 min / jour",
    focus: ["Salutations", "Politesse", "Questions simples"]
  },
  {
    title: "Mini-conversations",
    description:
      "Entraîne-toi sur des dialogues courts pour fluidifier tes réponses et ton écoute.",
    duration: "3 fois / semaine",
    focus: ["Dialogues", "Compréhension orale", "Prononciation"]
  }
];

export const culturalSnapshots = [
  {
    title: "Le rituel du çay",
    description:
      "Le thé turc (çay) est l'occasion parfaite d'engager la conversation. On te proposera souvent «Çay içer misin?» (Veux-tu du thé ?)."
  },
  {
    title: "Les suffixes en action",
    description:
      "Les suffixes sont omniprésents : pour exprimer la possession, la direction ou le temps. Apprends à les repérer pour mieux comprendre."
  },
  {
    title: "Le tutoiement",
    description:
      "Tu peux tutoyer («sen») très rapidement, surtout avec les personnes de ton âge. Utilise «siz» dans un contexte formel ou avec plusieurs personnes."
  }
];
