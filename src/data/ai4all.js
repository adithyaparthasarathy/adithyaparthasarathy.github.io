// Stanford AI4ALL 2026 — daily journal.
// `art` points at /img/ai4all/<file>.png. Those are generated separately (see
// IMAGE-PROMPTS.md at the repo root). Any entry whose art file is missing falls
// back to a typographic plate, so the page is never broken by a missing image.

export const meta = {
  eyebrow: 'STANFORD AI4ALL · NLP COHORT',
  title: 'TWELVE\nDAYS',
  sub: 'Forty students. Two weeks on campus. What we were taught, by whom, and which ideas actually changed how I work.',
  dates: '20 — 31 JULY 2026',
  demo: 'https://fake-news-detector-tau-three.vercel.app',
}

// Instrument panel for this route. Same furniture as the homepage HUD, its own
// readout: Stanford's coordinates instead of Redmond's, days instead of scenes.
export const hud = {
  brand: 'AI4ALL · 2026',
  reg: 'STANFORD HAI × NLP COHORT',
  metaTop: '37.4275° N / 122.1697° W',
  metaBottom: 'TWELVE DAYS · JULY 2026',
  unit: 'DAY',
  cue: 'READ',
}

// The journal runs long, so the light→dark turn sits about two thirds down.
// The 3D layer and the page theme both key off these, so they stay in step.
export const NIGHT_START = 0.6
export const NIGHT_FULL = 0.76

// This route's flight. Different handles from the homepage: the plane works
// deeper into the scene and climbs across the two weeks rather than sweeping
// flat from side to side, and the camera drifts wider to sit further back
// behind the text.
export const flight = {
  camera: [
    { at: 0.0, pos: [-2.4, 1.0, 6.6], look: [0, 0.05, 0] },
    { at: 0.24, pos: [-1.2, 1.8, 8.0], look: [0, 0.3, 0] },
    { at: 0.5, pos: [2.2, 1.5, 7.6], look: [0, 0.15, 0] },
    { at: 0.74, pos: [1.0, 2.5, 8.4], look: [0, 0.45, 0] },
    { at: 1.0, pos: [-0.6, 1.2, 6.4], look: [0, 0.0, 0] },
  ],
  plane: [
    // opens left and pushed back: the masthead photo owns the right third here,
    // where the homepage keeps its hero photo on the left
    { at: 0.0, pos: [-1.6, -0.2, -1.3] },
    { at: 0.12, pos: [0.5, 0.35, -1.6] },
    { at: 0.26, pos: [-2.0, 0.05, -0.2] },
    { at: 0.38, pos: [-0.6, -0.4, 1.2] },
    { at: 0.5, pos: [1.9, 0.2, -0.7] },
    { at: 0.62, pos: [0.2, 0.7, -2.1] },
    { at: 0.76, pos: [-1.8, 0.35, 0.6] },
    { at: 0.88, pos: [-0.3, 1.0, -1.1] },
    { at: 1.0, pos: [1.3, 0.25, 0.7] },
  ],
}

// Hero photo beside the masthead, mirroring the homepage lockup.
export const portrait = {
  src: '/img/ai4all-3.jpg',
  alt: 'On stage on the final day with our cohort mentors',
  focus: 'center 30%',
  caption: 'Final day, with our cohort mentors.',
}

// Mid-page break so the reading does not run unbroken from day one to day ten.
export const gallery = {
  kicker: 'ON CAMPUS',
  after: 7, // insert after this many day entries
  frames: [
    { src: '/img/ai4all-2.jpg', alt: 'Stanford HAI', focus: 'center 30%', caption: 'Stanford HAI.' },
    { src: '/img/ai4all-1.jpg', alt: 'Between sessions on campus', focus: 'center 30%', caption: 'Between sessions.' },
  ],
}

export const stats = [
  { n: '40', label: 'students in the program' },
  { n: '04', label: 'research cohorts' },
  { n: '25K', label: 'articles cleaned + clustered' },
  { n: '0.84', label: 'F1 on unseen sources' },
]

export const days = [
  {
    id: 'day-01', index: '01', date: 'MON 20 JUL',
    kicker: 'ORIENTATION',
    title: 'You stop writing rules\nand start choosing data.',
    art: '/img/ai4all/day-01.png',
    artAlt: 'A rigid list of rules on one side, a scatter of examples forming their own pattern on the other',
    body: [
      'We opened in the Fujitsu Room on the fourth floor of Gates. The first idea of the program turned out to sit underneath every other one: with ordinary code you tell a machine exactly what to do, and with machine learning you show it examples and it works out the pattern itself. Which means a system’s behaviour comes from the data you picked, not the rules you wrote.',
      'In the afternoon the cohorts split. Computer Vision stayed in Gates; Medical AI, Robotics and my NLP group crossed to CoDa. Students from across the US and from France, Canada and China, so our first conversation about misinformation already had four national contexts in it. Mei Tan and Varun Mangla set out the plan: build something that separates real news from fake, starting unsupervised and working up to transformers.',
    ],
  },
  {
    id: 'day-02', index: '02', date: 'TUE 21 JUL',
    kicker: 'FOUNDATIONS',
    title: 'Pixels and words,\none underlying trick.',
    art: '/img/ai4all/day-02.png',
    artAlt: 'An image grid and a language waveform resolving into the same representation',
    body: [
      'The morning lecture was about turning text into something a model can compute over. Tokenisation, vocabulary, and the basic problem that a computer knows nothing about a word until you hand it a number.',
      'Then Jiajun Wu on computer vision. I am in the NLP cohort and I filled more pages that hour than I expected, because it was the same idea as the day before. A vision model is not following a description of what a cat looks like. It pulls patterns out of examples the way a language model does, and the fact that one runs on pixels and the other on words is closer to plumbing than to a real difference.',
    ],
  },
  {
    id: 'day-03', index: '03', date: 'WED 22 JUL',
    kicker: 'PROBABILITY',
    title: 'Where the labels\ncome from.',
    art: '/img/ai4all/day-03.png',
    artAlt: 'Two overlapping circles with the intersection highlighted, showing conditional probability',
    body: [
      'We got our datasets: about 12,600 real articles from Reuters, about 12,600 fabricated, and LIAR, political statements rated by fact-checkers on a six-point scale from true down to pants on fire. Before touching any of it we were made to think about where those labels came from. One editor went through all twelve thousand LIAR statements by hand, and every model trained on that data inherits all of it, fatigue included.',
      'Then probability from the beginning, up to the clearest explanation of conditional probability I have heard: what is the chance that “piña colada” means a drink, given that the same sentence contains the word “delicious”? Letting the words around a word change what you believe it means is roughly what attention does. We derived Bayes by hand and applied it to spam, which exposed the assumption sitting inside Naive Bayes: that every word in a document is independent of every other word. Someone asked how often that is true of language. Never. It is one of the strongest baselines in text classification anyway.',
    ],
    quote: {
      text: 'What do we actually want from AI? Not just efficiency. Consider whether the difficulty and the making are part of what gives work its value.',
      cite: 'Ge Wang — faculty talk',
    },
  },
  {
    id: 'day-04', index: '04', date: 'THU 23 JUL',
    kicker: 'MEDICAL AI',
    title: 'A slide that\nnever existed.',
    art: '/img/ai4all/day-04.png',
    artAlt: 'An empty image frame surrounded by confident annotations and a diagnosis pointing at nothing',
    body: [
      'The Medical AI lecture was the hour that stayed with me. Our speaker pasted a physician’s case notes into Gemini: a seven-year-old boy, two years of recurrent inflammatory attacks, elevated markers, imaging that showed nothing conclusive, a series of specialists who could not find the cause. The model named the condition in seconds. Then he told us the seven-year-old was him. His parents had taken him to more than ten doctors along the East Coast. The one who solved it had seen the same lab markers years earlier, remembered, and ordered the genetic test. The condition turns up in about one in fifty to a hundred thousand people.',
      'He would not let that become a criticism of the other doctors. No physician holds every rare disease in memory. The model is not smarter than they were, it has read more and it does not forget, and that reframing is the most useful way I have found to think about where these systems genuinely help.',
      'The afternoon was Mohammad Asadi on multimodal physician assistants, including the work his group calls medical mirages. They sent twelve leading models a prompt asking them to identify tissue in a histopathology slide and deliberately attached no image. More than 60% of the time the models produced a confident, detailed description of a slide that did not exist and then diagnosed it. They do not imagine healthy tissue. They imagine tumours.',
    ],
    quote: { text: 'Confidence is not evidence.', cite: 'Mohammad Asadi — Towards Multimodal Physician Assistants' },
  },
  {
    id: 'day-05', index: '05', date: 'FRI 24 JUL',
    kicker: 'DEPLOYMENT',
    title: 'The talk with\nno slides.',
    art: '/img/ai4all/day-05.png',
    artAlt: 'A patient timeline with a few sparse events and long empty stretches between them',
    body: [
      'The faculty talk on AI in healthcare used no slides at all. He had us turn our paper landscape, draw an arrow across the top for five years of a life, and mark the medical events along it. The point was that medical data is structurally incomplete. A self-driving car has fifteen sensors reporting continuously. A person turns up at a hospital, has three tests, then generates nothing for two years. Every method we use assumes a full matrix and clinical data never is. Stanford Hospital runs 1,544 separate IT systems and stores ultrasound five different ways depending on which department did the scan.',
      'Then the constraint nobody writes papers about: work capacity. There are 123 medical specialties. Say most of them deploy a model that runs during your fifteen-minute appointment and ten percent raise an alert. That is twelve alerts, two minutes of follow-up each, twenty-four minutes of work inside a fifteen-minute visit. Thousands of medical AI papers appear every year and very few are ever deployed, and the reason is rarely accuracy. Nobody asked who would do the resulting work.',
    ],
    quote: {
      text: 'A model is a complete encapsulation of what you trained it on. Train it on junk and it learns junk.',
      cite: 'Faculty talk — Introduction to AI in Healthcare',
    },
  },
  {
    id: 'day-06', index: '06', date: 'SAT 25 JUL',
    kicker: 'FIELD TRIP',
    title: 'Decades of patient\nmeasurement.',
    art: '/img/ai4all/day-06.png',
    artAlt: 'A small body on an elliptical orbit approaching a planet, with impact rings',
    body: [
      'Saturday at the California Academy of Sciences. The planetarium programme covered Barringer Crater in Arizona and Chicxulub beneath the Yucatán, two hundred kilometres wide, which ended the Cretaceous mostly by filling the atmosphere with debris and shutting down photosynthesis for months rather than through the impact itself.',
      'What stuck with me was the timescale of the observation work behind all of it. Cataloguing near-Earth objects is decades of patient measurement with no immediate payoff, done so that a future generation has the data to act on. After a week of trying to move a number by Friday, that was worth hearing.',
    ],
  },
  {
    id: 'day-07', index: '07', date: 'SUN 26 JUL',
    kicker: 'CROSS-COHORT',
    title: 'Four problems,\none shape.',
    art: '/img/ai4all/day-07.png',
    artAlt: 'Four separate paths converging on a single point',
    body: [
      'Our free day ended with a mixer where the four cohorts finally compared notes. Robotics was simulating an arm that identifies and sorts objects. Computer Vision was working with satellite imagery. Medical AI was adapting a vision-language model for biomedical images, running into exactly the domain-adaptation problems Mohammad Asadi had described on Thursday.',
      'Four different problems, and everyone was stuck on a version of the same one: the general-purpose model is not good enough on the specific task, and the real work is closing that gap honestly.',
    ],
  },
  {
    id: 'day-08', index: '08', date: 'MON 27 JUL',
    kicker: 'EVALUATION',
    title: 'The day my best score\nturned out to be a lie.',
    art: '/img/ai4all/day-08.png',
    artAlt: 'A confusion matrix with precision and recall marked on opposite axes',
    feature: true,
    body: [
      'Monday was about evaluation and it was the most useful day of the two weeks. We started with why accuracy is a bad measure. If 95% of your examples carry one label, a model that always guesses that label scores 95% having learned nothing. There is far more real news in the world than fabricated news, so this was about to be my problem specifically.',
      'Then precision and recall, taught by argument rather than formula. Screening for a malignant tumour, the room converged on recall. Predicting guilt in a criminal case, we split, and one student argued for precision because wrongly convicting someone follows them for the rest of their life. Nobody had a rebuttal. There is no universally right answer, only a decision about which error you are willing to accept, and that is a value judgment rather than a technical one.',
      'The idea that redirected my project was internal versus external validity. A strong score on your own held-out test set only proves you beat your own earlier attempts. I took two results to the mentors that afternoon. My six-class LIAR classifier was doing badly, macro F1 between 0.22 and 0.36, and the fix had nothing to do with hyperparameters: the six labels are ordinal, so classification was the wrong shape for the problem. The second result was a fine-tuned model returning 1.00 on every metric.',
    ],
    quote: {
      text: 'It’s found a hack. It’s definitely found a hack. Somewhere in here it’s found a hack. Go find what the hack is and remove it.',
      cite: 'My mentor, about four seconds after seeing a perfect score',
    },
    after: [
      'He was right. The model was not reading the articles, it had found a shortcut in how the data was formatted and was exploiting it, which is a failure of my pipeline rather than a win for the model. So I built an external test set: 2,500 fabricated articles from sources the model had never seen, on topics absent from my training data, mixed with real ones. On that, my Naive Bayes classifier came back around 0.84 F1. Lower, and worth far more.',
      'When I asked what score I should be aiming for, the answer was that no such number exists on its own. A browser extension showing a soft warning is advisory and 0.7 may be plenty. A diagnostic system carries a different burden. The metric follows from the deployment, not the other way around.',
    ],
  },
  {
    id: 'day-09', index: '09', date: 'TUE 28 JUL',
    kicker: 'ARCHITECTURES',
    title: 'Every architecture is an\nargument about language.',
    art: '/img/ai4all/day-09.png',
    artAlt: 'Three rows: a sequential chain, a sliding window, and a fully connected attention mesh',
    body: [
      'Tuesday covered neural architectures and retroactively explained the limits of everything I had built the week before. Under a bag-of-words representation the phrase “not fake” is the word not and the word fake with nothing connecting them, which means every model I had trained so far was incapable of reading a sentence.',
      'The running example was “the movie seemed boring at first, but then it became surprisingly good.” Word counting is stuck: it sees boring, it sees good, it cannot resolve them. An RNN carries a hidden state forward, turns negative at boring and starts reversing at but. A CNN slides a window so “boring at first” is read as a unit. A transformer drops sequence altogether and lets surprisingly attend straight back to boring at first, because that is where the meaning of the sentence actually lives. Frequency, order, or long-range relationship: you commit to one of those positions before writing any code.',
      'In the afternoon, Yuejiag Liu on robotics, a tour of the Stanford Robotics Center, and Bo Young Lee of AI4ALL National.',
    ],
  },
  {
    id: 'day-1011', index: '10', date: 'WED 29 — THU 30 JUL',
    kicker: 'BUILD',
    title: 'The part that never\nmakes the summary.',
    art: '/img/ai4all/day-10.png',
    artAlt: 'A tangled line gradually resolving into a straight path',
    body: [
      'Two full working days, and I want to describe them accurately, because this is what most of research consists of and it never appears in the highlight reel.',
      'I traced back through the preprocessing to find where information about the label was reaching the model, and removed it. I re-ran every model against the external test set so my numbers were finally comparable. I rebuilt the LIAR component along the lines suggested on Monday. And I cut two pieces of the project I was attached to and could not defend in eight minutes, which was the least enjoyable and probably most valuable decision of the week. Almost none of that produces an interesting sentence. All of it is why the final result was worth presenting.',
    ],
  },
  {
    id: 'day-12', index: '12', date: 'FRI 31 JUL',
    kicker: 'PRESENTATIONS',
    title: 'The demo ran.',
    art: '/img/ai4all/day-12.png',
    artAlt: 'A presentation screen showing a rising result in front of an audience',
    body: [
      'Each cohort presented to Stanford faculty, mentors and each other. I presented the fake news detector: roughly 25,000 articles cleaned, clustered with TF-IDF and K-Means to establish what fabricated news is even about before trying to classify it, log-odds to surface the vocabulary separating the two classes, Naive Bayes and Logistic Regression trained and compared, and everything validated against the external test set rather than my own data. 0.84 F1 on sources it had never seen. The live demo ran, which was not guaranteed.',
      'Then we watched the other three cohorts. A working simulation of a robotic arm that sorts objects. The satellite imagery work. The adapted vision-language model for biomedical images. Four problems that could not have looked more different two weeks earlier, and by the end all four presentations were about the same thing: the gap between a model that scores well and a model that works.',
    ],
  },
]

export const takeaways = [
  {
    title: 'Confidence is not evidence',
    body: 'I watched a researcher show that leading models will describe and diagnose a medical image that was never provided. Four days later my own model handed me a perfect score by exploiting a formatting artefact. The same lesson arrived twice from opposite directions.',
  },
  {
    title: 'The model is rarely the hard part',
    body: 'The work is knowing what your data is missing, picking a metric that matches what happens when you are wrong, and knowing who acts on the output. A system that raises twelve alerts inside a fifteen-minute appointment has helped nobody, whatever its accuracy.',
  },
  {
    title: 'Simple methods deserve more respect',
    body: 'Naive Bayes rests on an assumption about language that is plainly false, and it was still my most honest performer. One of the faculty told us logistic regression is enough the overwhelming majority of the time, and he was not being modest.',
  },
]

export const thanks =
  'My thanks to Mei Tan and Varun Mangla, who taught our cohort and were honest with me about my results in a way that made me want to fix them. To the Stanford faculty and graduate researchers who gave their time to teach high school students. To Stanford HAI, the AI4ALL team and Dr. Fei-Fei Li for building a program that treats us as capable of real work. And to my cohort, who came from across the country and around the world.'
