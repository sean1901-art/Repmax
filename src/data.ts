export const DATA = {
  user: { name: 'Sean', streak: 12 },

  today: {
    name: 'Push',
    focus: 'Pec · Épaules · Triceps',
    duration: 52,
    exercises: 5,
  },

  week: {
    sessions: 4,
    goal: 5,
    volume: 18.4,
    minutes: 214,
    bars: [
      { d: 'L', v: 62, done: true },
      { d: 'M', v: 0,  done: false },
      { d: 'M', v: 88, done: true },
      { d: 'J', v: 0,  done: false },
      { d: 'V', v: 74, done: true },
      { d: 'S', v: 95, done: true },
      { d: 'D', v: 0,  done: false },
    ],
  },

  records: [
    { lift: 'Développé couché', value: '92,5', unit: 'kg', delta: '+2,5' },
    { lift: 'Squat', value: '140', unit: 'kg', delta: '+5' },
  ],

  recent: [
    { name: 'Pull', focus: 'Dos · Biceps', date: 'Hier', volume: '6,2 t', sets: 18 },
    { name: 'Legs', focus: 'Quadri · Ischio', date: 'Sam.', volume: '8,1 t', sets: 21 },
    { name: 'Push', focus: 'Pec · Épaules', date: 'Ven.', volume: '5,9 t', sets: 19 },
  ],

  groups: ['Tous', 'Pec', 'Dos', 'Épaules', 'Jambes', 'Bras', 'Abdos'],

  exercises: [
    { id: 'bench',    name: 'Développé couché',           group: 'Pec',      equip: 'Barre',    last: '90 kg × 8',   pr: '92,5 kg', fav: true },
    { id: 'incline',  name: 'Développé incliné haltères', group: 'Pec',      equip: 'Haltères', last: '34 kg × 10',  pr: '36 kg' },
    { id: 'ohp',      name: 'Développé militaire',         group: 'Épaules',  equip: 'Barre',    last: '55 kg × 6',   pr: '57,5 kg', fav: true },
    { id: 'lat',      name: 'Élévations latérales',        group: 'Épaules',  equip: 'Haltères', last: '14 kg × 14',  pr: '16 kg' },
    { id: 'dips',     name: 'Dips lestés',                 group: 'Triceps',  equip: 'Poids',    last: '+25 kg × 9',  pr: '+30 kg' },
    { id: 'pushdown', name: 'Extension triceps poulie',    group: 'Bras',     equip: 'Poulie',   last: '32 kg × 12',  pr: '36 kg' },
    { id: 'squat',    name: 'Squat',                       group: 'Jambes',   equip: 'Barre',    last: '135 kg × 5',  pr: '140 kg', fav: true },
    { id: 'deadlift', name: 'Soulevé de terre',            group: 'Dos',      equip: 'Barre',    last: '170 kg × 4',  pr: '175 kg', fav: true },
    { id: 'pullup',   name: 'Tractions lestées',           group: 'Dos',      equip: 'Poids',    last: '+20 kg × 7',  pr: '+25 kg' },
    { id: 'row',      name: 'Rowing barre',                group: 'Dos',      equip: 'Barre',    last: '85 kg × 9',   pr: '90 kg' },
    { id: 'curl',     name: 'Curl biceps barre',           group: 'Bras',     equip: 'Barre',    last: '42 kg × 10',  pr: '45 kg' },
    { id: 'legcurl',  name: 'Leg curl',                    group: 'Jambes',   equip: 'Machine',  last: '60 kg × 12',  pr: '65 kg' },
    { id: 'crunch',   name: 'Crunch lesté',                group: 'Abdos',    equip: 'Poids',    last: '20 kg × 15',  pr: '25 kg' },
  ],

  session: {
    name: 'Push',
    focus: 'Pec · Épaules · Triceps',
    exercises: [
      {
        id: 'bench', name: 'Développé couché', group: 'Pec', rest: 120,
        sets: [
          { prev: '90 × 8',    weight: 90,   reps: 8 },
          { prev: '90 × 8',    weight: 90,   reps: 8 },
          { prev: '92,5 × 6',  weight: 92.5, reps: 6 },
          { prev: '92,5 × 6',  weight: 92.5, reps: 5 },
        ],
      },
      {
        id: 'incline', name: 'Développé incliné haltères', group: 'Pec', rest: 90,
        sets: [
          { prev: '34 × 10', weight: 34, reps: 10 },
          { prev: '34 × 10', weight: 34, reps: 10 },
          { prev: '34 × 9',  weight: 34, reps: 9 },
        ],
      },
      {
        id: 'ohp', name: 'Développé militaire', group: 'Épaules', rest: 120,
        sets: [
          { prev: '55 × 6', weight: 55, reps: 6 },
          { prev: '55 × 6', weight: 55, reps: 6 },
          { prev: '55 × 5', weight: 55, reps: 5 },
        ],
      },
      {
        id: 'lat', name: 'Élévations latérales', group: 'Épaules', rest: 60,
        sets: [
          { prev: '14 × 14', weight: 14, reps: 14 },
          { prev: '14 × 12', weight: 14, reps: 12 },
          { prev: '14 × 12', weight: 14, reps: 12 },
        ],
      },
      {
        id: 'pushdown', name: 'Extension triceps poulie', group: 'Triceps', rest: 60,
        sets: [
          { prev: '32 × 12', weight: 32, reps: 12 },
          { prev: '32 × 12', weight: 32, reps: 12 },
          { prev: '32 × 10', weight: 32, reps: 10 },
        ],
      },
    ],
  },
};

export type Exercise = typeof DATA.exercises[0];
export type SessionExercise = typeof DATA.session.exercises[0];
export type SessionSet = SessionExercise['sets'][0] & { done: boolean };
export type SessionExerciseState = Omit<SessionExercise, 'sets'> & { sets: SessionSet[] };
