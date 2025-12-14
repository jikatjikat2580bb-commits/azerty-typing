// Course-style lessons: sequential letter-by-letter beginner course
export const LESSONS = [
  {
    id: 'course-beginners',
    title: { en: 'Beginner Course — Start from zero', fr: 'Cours débutant — Commencer de zéro' },
    desc: {
      en: 'Step-by-step course: learn finger placement letter-by-letter, practice and get congratulated with emojis and confetti.',
      fr: 'Cours pas à pas : apprenez le placement des doigts lettre par lettre, entraînez-vous et recevez des félicitations avec emojis et confettis.'
    },
    type: 'course',
    // sequence of small lessons (order matters). Each step is one character practice.
    steps: [
      // Home row starter (common AZERTY)
      { key: 'A', finger: 'LI', reps: 8, hints: { en: 'Left index — rest on A', fr: "Index gauche — reposez sur A" } },
      { key: 'Z', finger: 'LM', reps: 8, hints: { en: 'Left middle — Z is next to A', fr: "Majeur gauche — Z près de A" } },
      { key: 'E', finger: 'LR', reps: 8, hints: { en: 'Left ring — E is frequent in French', fr: "Annulaire gauche — E est fréquent" } },
      { key: 'R', finger: 'LI', reps: 8, hints: { en: 'Left index — reach slightly up', fr: "Index gauche — montez légèrement" } },
      { key: 'T', finger: 'LI', reps: 8, hints: { en: 'Left index — T often next to R', fr: "Index gauche — T près de R" } },
      // Right hand home row
      { key: 'H', finger: 'RI', reps: 8, hints: { en: 'Right index — rest on J by default; H uses right index', fr: "Index droit — H utilise l'index droit" } },
      { key: 'J', finger: 'RI', reps: 8, hints: { en: 'Right index — feel the small bump on J', fr: "Index droit — sentez la bosse sur J" } },
      { key: 'K', finger: 'RM', reps: 8, hints: { en: 'Right middle — return to home row after strike', fr: "Majeur droit — retournez à la ligne de base" } },
      { key: 'L', finger: 'RR', reps: 8, hints: { en: 'Right ring — small movement', fr: "Annulaire droit — petit mouvement" } },
      { key: 'M', finger: 'RP', reps: 8, hints: { en: 'Right pinky — used for some letters and punctuation', fr: "Auriculaire droit — pour certaines lettres" } },
      // A few top-row or special chars to finish
      { key: '&', finger: 'LP', reps: 6, hints: { en: 'Left pinky — symbol & is on top-left AZERTY', fr: "Auriculaire gauche — & en AZERTY" }, label: '&' },
      { key: 'é', finger: 'LR', reps: 6, hints: { en: 'Left ring — common French character', fr: "Annulaire gauche — caractère fréquent" }, label: 'é' }
    ]
  },

  // keep previous lessons if you want (short example of other types)
  {
    id: 'home-words',
    title: { en: 'Words: home row practice', fr: 'Mots : entraînement ligne de base' },
    desc: {
      en: 'Short words focusing on letters of the home row.',
      fr: 'Mots courts ciblant les lettres de la ligne de base.'
    },
    type: 'words',
    texts: {
      en: ['rate', 'data', 'area', 'trade', 'read', 'dear'],
      fr: ['mare','rade','maree','tart']
    }
  }
]