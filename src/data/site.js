// CONTENT — edit this to make the site yours. Plain, specific copy.

export const profile = {
  name: 'ADITHYA',
  surname: 'PARTHASARATHY',
  callsign: 'ADITHYA P.',
  reg: 'SYNTHETIC JETS × DISASTER NLP',
  location: 'REDMOND, WA',
  coords: '47.6740° N / 122.1215° W',
  role: 'AERO × NLP · CLASS OF 2029',
  photo: '/img/me.jpg', // main photo (smiling, hands on desk)
  heroSub:
    "I'm a sophomore at Redmond High. I work on aerodynamics and NLP — I built a wind tunnel in my garage to test flow-control ideas, and I train language models on messy real-world data. I got into Stanford's AI4ALL for NLP this summer.",
}

export const NIGHT_START = 0.80
export const NIGHT_FULL = 0.90

export const scenes = [
  {
    id: 'about', type: 'text', index: '02', kicker: 'ABOUT',
    title: 'A bit about\nwhat I do.',
    body:
      "I mostly work on aerodynamics and machine learning. I like projects where I have to actually build the thing and test it, not just read about it — that's why I ended up running my own wind tunnel and training models on real data instead of clean textbook sets.",
  },
  {
    id: 'sja', type: 'show', index: '03', kicker: 'WSSEF · 1ST PLACE', side: 'left',
    images: ['/img/sja-1.jpg', '/img/sja-2.png', '/img/sja-3.png'],
    title: 'Synthetic jet\nactuators.',
    body:
      "I wanted to see if I could push stall back on a NACA 0012 wing using synthetic jet actuators — tiny pulsing jets that keep airflow attached a little longer. I ran CFD to figure out where they should go, then built the wind tunnel myself to test it: Arduino UNO R4, an MPU6050, an HX711 load cell, and piezo actuators on custom MOSFET circuitry. It won first place and two special awards at WSSEF.",
  },
  {
    id: 'bert', type: 'text', index: '04', kicker: 'RESEARCH',
    title: 'Reading disaster\ntweets with BERT.',
    body:
      "I trained a BERT model to sort real disaster tweets from everything else. The hard part was the data — noisy, imbalanced, and a lot of it mislabeled — so I used a local Qwen model to re-check the questionable examples, then cleaned up the rest with threshold sweeping and hard-negative sampling. It ended up at 0.91 recall.",
    specs: ['bert-base-uncased', 'PyTorch', 'Qwen relabeling', 'Hard-negative sampling', 'Threshold sweep'],
  },
  {
    id: 'ai4all', type: 'show', index: '05', kicker: 'STANFORD AI4ALL · NLP', side: 'right',
    images: ['/img/ai4all-2.jpg', '/img/ai4all-3.jpg', '/img/ai4all-1.jpg'],
    focus: ['center 30%', 'center 45%', 'center 35%'],
    title: 'Stanford\nAI4ALL.',
    body:
      "This summer I got into Stanford's AI4ALL, a selective program that brings high schoolers onto campus to work on real AI research. I was on the NLP track, learning from Stanford researchers and grad students who do this for a living. The biggest thing I took away was how real research actually gets done — going from a vague question and messy data to something you can stand behind. Easily one of the best things I've done.",
  },
  {
    id: 'vex', type: 'show', index: '06', kicker: 'VEX IQ · STATE CHAMPION', side: 'right',
    images: ['/img/vex-1.jpg', '/img/vex-2.jpg', '/img/vex-3.jpg', '/img/vex-4.jpg'],
    focus: ['center 12%'], // vex-1 framed higher so your face isn't cropped; rest use the default
    title: 'Robotics, and\n40+ awards.',
    body:
      "I've done VEX IQ robotics since 5th grade. My team won Washington State, placed 3rd at the VEX IQ World Championship one year and 4th the next, and picked up 40+ awards along the way — Skills, Teamwork, Inspire, Innovate, Excellence, and Design. I still help out at events when I can.",
  },
  {
    id: 'chemist', type: 'show', index: '07', kicker: 'YOU BE THE CHEMIST', side: 'left',
    images: [], // add photos here once you have them: '/img/chemist-1.jpg', ...
    video: '5x4H78lsdbE', // YouTube video id
    videoThumb: '/img/you-be-the-chemist-logo.png',
    title: 'Washington State\nChampion.',
    body:
      "I won the You Be The Chemist Challenge at the state level. My project was on landslide prevention. It was the first time I really got into taking a science question and testing it myself instead of just answering it on paper.",
  },
  {
    id: 'awards', type: 'awards', index: '08', kicker: 'ALSO', night: true,
    title: 'A few more\nfor the log.',
  },
  {
    id: 'contact', type: 'contact', index: '09', kicker: 'CONTACT', night: true,
    title: "Let's talk.",
    body: "Email is the best way to reach me. I'm open to research, internships, and good problems.",
  },
]

// remaining awards for the (dark) summary scene
export const honors = [
  { org: 'CSRSEF', award: 'Special Award', note: 'Regional science & engineering fair' },
  { org: 'TAMIL SCHOOL', award: 'Volunteer', note: 'Most Sundays' },
]

export const contact = {
  email: 'adithya.parthasarathy11@gmail.com',
  socials: [
    { label: 'GITHUB', url: '' }, // FILL
    { label: 'LINKEDIN', url: '' }, // FILL
    { label: 'X / TWITTER', url: '' }, // FILL
  ],
}

// The camera holds a steady, gently-breathing FRONT-ON view (it always looks at
// world origin). Movement comes from flying the PLANE itself — see planePath —
// so the model genuinely slides across the screen and grows/shrinks, instead of
// staying glued to the middle while the camera orbits it.
export const cameraPath = [
  { at: 0.0, pos: [1.6, 1.5, 7.4], look: [0, 0.2, 0] },
  { at: 0.28, pos: [1.2, 1.7, 7.0], look: [0, 0.25, 0] },
  { at: 0.56, pos: [1.8, 1.5, 7.2], look: [0, 0.2, 0] },
  { at: 0.84, pos: [1.0, 1.9, 6.8], look: [0, 0.25, 0] }, // climb a touch into night
  { at: 1.0, pos: [0.6, 1.6, 7.6], look: [0, 0.1, 0] },
]

// Plane flight path — WORLD position of the model as you scroll. x slides it
// across the screen (left/right), z moves it toward/away from the fixed camera
// (bigger/smaller). Sides alternate so it sweeps back and forth.
export const planePath = [
  { at: 0.0, pos: [0.0, 0.0, 0.0] }, // hero — centered
  { at: 0.125, pos: [-1.7, 0.15, -0.5] }, // about — ease LEFT
  { at: 0.25, pos: [1.6, -0.1, 0.7] }, // sja — swing RIGHT, a touch closer
  { at: 0.375, pos: [-1.8, 0.2, -0.5] }, // bert — back to LEFT
  { at: 0.5, pos: [1.7, -0.05, 0.8] }, // ai4all — RIGHT, closer
  { at: 0.625, pos: [-1.6, 0.15, -0.3] }, // vex — LEFT
  { at: 0.75, pos: [1.5, 0.1, 0.4] }, // chemist — RIGHT
  { at: 0.875, pos: [-1.1, 0.3, 0.1] }, // awards — settle left-of-center (night)
  { at: 1.0, pos: [0.0, 0.05, -1.2] }, // contact — center, ease back
]
