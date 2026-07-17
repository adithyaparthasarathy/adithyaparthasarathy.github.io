// ============================================================================
//  EDIT ME  —  This is the only file you need to change to fill in your site.
//  Everything on the page reads from here. See CONTENT.md for a plain-English
//  guide. Values marked  // FILL  are placeholders — replace them.
// ============================================================================

export const profile = {
  name: 'Adithya Parthasarathy',
  // A short punchy line under your name. Keep it to a few words.
  tagline: 'Student · Builder · I ship apps that solve real problems', // FILL
  // 1–2 sentences that appear right under the tagline in the hero.
  intro:
    'I design and build web and mobile apps end to end — from the first idea to the polished, shipped product.', // FILL
  // Optional: shown in the browser tab / social previews.
  location: 'Redmond, WA',
}

export const about = {
  // A short paragraph (2–4 sentences) about who you are and what you build.
  body:
    'I’m a high-school student in the Lake Washington School District and a hands-on builder. ' +
    'I’ve shipped everything from study tools and news apps to games and AI assistants. ' +
    'I care about clean design, fast interfaces, and products people actually want to use.', // FILL
  // Small labels shown as chips next to the bio.
  quickFacts: [
    'Redmond, WA',
    'Lake Washington SD',
    'Full-stack builder', // FILL
    'Open to opportunities', // FILL
  ],
}

// Each project becomes a card. Add, remove, or reorder freely.
// Leave `link` as '' to hide the link button. `tags` are the little tech pills.
export const projects = [
  {
    title: 'Project One', // FILL
    description:
      'One or two sentences on what it is, who it’s for, and what you built.', // FILL
    tags: ['React', 'TypeScript'], // FILL
    link: '', // FILL — e.g. 'https://github.com/you/project' or a live URL
  },
  {
    title: 'Project Two', // FILL
    description: 'One or two sentences describing this project.', // FILL
    tags: ['React Native', 'Expo'], // FILL
    link: '',
  },
  {
    title: 'Project Three', // FILL
    description: 'One or two sentences describing this project.', // FILL
    tags: ['Node', 'API'], // FILL
    link: '',
  },
  {
    title: 'Project Four', // FILL
    description: 'One or two sentences describing this project.', // FILL
    tags: ['Design', 'UI/UX'], // FILL
    link: '',
  },
  {
    title: 'Project Five', // FILL
    description: 'One or two sentences describing this project.', // FILL
    tags: ['AI', 'Python'], // FILL
    link: '',
  },
  {
    title: 'Project Six', // FILL
    description: 'One or two sentences describing this project.', // FILL
    tags: ['Web', 'Vite'], // FILL
    link: '',
  },
]

// Starter ideas from your machine — uncomment/copy any into `projects` above:
//   Meridian      — (React Native / Expo) …
//   StudyAce      — AP exam prep platform …
//   Arc           — student achievement tracker …
//   BriefD        — teen news web app …
//   Fantasy Cricket — fantasy sports app …
//   JARVIS        — AI assistant …
//   Bhagavad Gita — mobile app …

// Grouped skill pills. Rename groups or add your own.
export const skills = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'Java'] }, // FILL
  { group: 'Frameworks', items: ['React', 'React Native', 'Vite', 'Node'] }, // FILL
  { group: 'Tools', items: ['Git', 'Figma', 'Xcode', 'VS Code'] }, // FILL
  { group: 'Design', items: ['UI/UX', 'Prototyping', 'Design systems'] }, // FILL
]

// Contact + social buttons. Leave a url as '' to hide that button.
export const contact = {
  email: 'adithya.parthasarathy11@gmail.com',
  socials: [
    { label: 'GitHub', url: '' }, // FILL — e.g. 'https://github.com/yourhandle'
    { label: 'LinkedIn', url: '' }, // FILL
    { label: 'Twitter / X', url: '' }, // FILL
  ],
}
