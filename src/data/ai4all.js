// Stanford AI4ALL 2026 — daily journal.
// `art` points at /img/ai4all/<file>.png. Those are generated separately (see
// IMAGE-PROMPTS.md at the repo root). Any entry whose art file is missing falls
// back to a typographic plate, so the page is never broken by a missing image.

export const meta = {
  eyebrow: 'STANFORD AI4ALL · NLP COHORT',
  title: 'TWELVE\nDAYS',
  sub: 'Forty of us spent two weeks on campus in the NLP cohort. This is what we were taught, who taught it, and which ideas changed how I work.',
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
  { n: '44.9K', label: 'articles in the corpus' },
  { n: '0.944', label: 'F1 on the fake class' },
]

export const days = [
  {
    id: 'day-01', index: '01', date: 'MON 20 JUL',
    kicker: 'ORIENTATION',
    title: 'You stop writing rules\nand start choosing data.',
    art: '/img/ai4all/day-01.png',
    artAlt: 'A rigid list of rules on one side, a scatter of examples forming their own pattern on the other',
    body: [
      'We opened in the Fujitsu Room on the fourth floor of Gates, and the first thing they taught us ended up sitting underneath everything else I learned. When you write ordinary code, you tell the machine every step and it does exactly that and nothing more. When you build a machine learning system, you hand it examples and it works out the pattern on its own.',
      'I had heard that before and thought I understood it. What I had missed was the cost. If the model learns its behaviour from your examples, you can no longer fix that behaviour by writing better rules. You fix it by choosing better data. Every gap in what you collected turns into a gap in what the model does, and you will never find it by rereading your own code.',
      'That afternoon the cohorts split up. Computer Vision stayed in Gates, and Medical AI, Robotics and my NLP group walked over to CoDa. People had come from across the US and from France, Canada and China, so our first argument about what counts as misinformation already had four countries in it. Mei Tan and Varun Mangla laid out our two weeks: build a system that separates real news from fake, start with methods that need no labels at all, and work up to transformers.',
    ],
  },
  {
    id: 'day-02', index: '02', date: 'TUE 21 JUL',
    kicker: 'FOUNDATIONS',
    title: 'Pixels and words,\none underlying trick.',
    art: '/img/ai4all/day-02.png',
    artAlt: 'An image grid and a language waveform resolving into the same representation',
    body: [
      'The morning lecture covered how you get text into a model at all. A computer knows nothing about a word until you give it a number, so you break each sentence into tokens, collect every token you have seen into a vocabulary, and index them. Everything downstream inherits that translation, which is why two systems can read one sentence and disagree about what is even in it.',
      'Jiajun Wu taught computer vision in the afternoon. I am in the NLP cohort and expected to sit through it politely, and instead I filled more pages that hour than in any other lecture. A vision model does not follow a description of what a cat looks like. It pulls patterns out of labelled examples, which is exactly what my text model was doing. One runs on pixel values and the other on token counts, and that turned out to be a difference in plumbing rather than in kind.',
      'That was the first time the four cohorts stopped looking to me like four subjects and started looking like one method aimed in four directions.',
    ],
  },
  {
    id: 'day-03', index: '03', date: 'WED 22 JUL',
    kicker: 'PROBABILITY',
    title: 'Where the labels\ncome from.',
    art: '/img/ai4all/day-03.png',
    artAlt: 'Two overlapping circles with the intersection highlighted, showing conditional probability',
    body: [
      'We got our datasets: roughly 12,600 real articles from Reuters, roughly 12,600 fabricated ones, and LIAR, a set of political statements that fact-checkers rated on a six-point scale running from true down to pants on fire.',
      'Before we were allowed to train anything, the mentors made us ask where those ratings came from. One editor read all twelve thousand LIAR statements and judged each one by hand. Somebody sat down twelve thousand times and decided whether a claim was half-true or barely-true, and any model trained on that file inherits those decisions along with whatever fatigue had set in by statement nine thousand. Later in the week they had us label data ourselves so we would know what that work feels like, and it changed how I read a benchmark score.',
      'Then we started probability from the beginning: sample spaces, dependent events, the sock drawer problem. Conditional probability came with the clearest explanation I have heard. What is the chance that piña colada refers to a drink, given that the same sentence contains the word delicious? The word next door changes what you believe the first word means, and getting a model to do that deliberately is roughly what an attention mechanism is for.',
      'We derived Bayes theorem by hand and ran it on spam. Working through it exposed the assumption buried inside Naive Bayes, which is that every word in a document is independent of every other word. Someone asked how often that holds for English. Never. The method is called naive for that reason and it still beats far more sophisticated models on plenty of text problems.',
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
      'The Medical AI lecture was the hour I keep coming back to. Our speaker pasted a physician\'s case notes into Gemini: a seven-year-old boy, two years of recurrent inflammatory attacks, elevated markers, imaging that showed nothing conclusive, and a run of specialists who could not find a cause. The model named the condition in seconds.',
      'Then he told us the seven-year-old was him. His parents had taken him to more than ten doctors along the East Coast. The one who finally solved it had treated a patient with the same lab markers years earlier, remembered that case, and ordered the genetic test that confirmed it. The condition shows up in roughly one in fifty to a hundred thousand people.',
      'He was careful not to turn that into a story about bad doctors. No physician carries every rare disease in memory, and the model was not reasoning better than any of them. It has read more and it does not forget. Treating these systems as recall at a scale no person can match, rather than as judgment, is the most useful frame I picked up in two weeks.',
      'Mohammad Asadi spoke in the afternoon on multimodal physician assistants. His lab builds systems where separate expert models read the ECG, the echocardiogram and the cardiac MRI, and an orchestrating model checks their conclusions against each other. When two of them disagree, that disagreement carries real diagnostic information, and the field had been throwing it away because each model was trained on its own.',
      'He finished with the work his group calls medical mirages. They sent twelve leading models a prompt asking them to identify the tissue in a histopathology slide, and attached no image at all. More than 60% of the time the models described a slide that did not exist, in detail, and then diagnosed it. They do not invent healthy tissue. They invent tumours. Of roughly 1,400 AI-enabled medical devices the FDA has cleared, not one is a generative model.',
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
      'The faculty talk on AI in healthcare used no slides. He had us turn our paper sideways, draw an arrow across the top standing for five years of a life, and mark the medical events along it. Most of us drew four or five dots with long gaps between them, which was his point.',
      'Medical data is incomplete in a way most data is not. A self-driving car carries fifteen sensors reporting continuously, and markets and weather and video all arrive as unbroken streams. A person shows up at a hospital, gets three tests, and then generates nothing at all for two years. Every method we had been taught assumes a full matrix of observations, and clinical records never are. Stanford Hospital runs 1,544 separate IT systems, and it stores ultrasound five different ways depending on which department ran the scan.',
      'He also gave us a grid: classify, predict and recommend, crossed against the science, the practice and the business of medicine. Classification is the easy corner. Prediction is harder. Recommendation is brutal, because the moment you recommend an action you are claiming cause rather than correlation. He described a group who clustered a few hundred patients and found that one cardiac condition was actually three diseases with different survival curves. A real result, and it will still take another decade to change what a physician does on a Tuesday morning.',
      'The last idea was the one nobody publishes, which is who does the resulting work. There are 123 medical specialties. Suppose most of them deploy a model that runs during your fifteen-minute appointment, and suppose ten percent of those models raise an alert. That is twelve alerts at two minutes of follow-up each, so twenty-four minutes of new work inside a fifteen-minute visit. Thousands of medical AI papers come out every year and almost none reach a clinic. Accuracy is rarely what stopped them.',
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
      'We spent Saturday at the California Academy of Sciences. The planetarium programme covered Barringer Crater in Arizona, dug out by an object maybe thirty metres across, and Chicxulub under the Yucatán, which is two hundred kilometres wide. Chicxulub ended the Cretaceous less through the impact itself than by throwing up enough debris to shut down photosynthesis for months afterwards.',
      'What stayed with me was the work behind knowing any of that. Cataloguing near-Earth objects means decades of measurement that pays off for nobody who does the measuring, carried out so a later generation has the numbers when it needs them. I had spent the week trying to move a metric before Friday, and it was worth remembering that some questions run on a different clock.',
    ],
  },
  {
    id: 'day-07', index: '07', date: 'SUN 26 JUL',
    kicker: 'CROSS-COHORT',
    title: 'Four problems,\none shape.',
    art: '/img/ai4all/day-07.png',
    artAlt: 'Four separate paths converging on a single point',
    body: [
      'Our free day ended with a mixer where the four cohorts finally compared notes. Robotics was simulating an arm that identifies an object and sorts it, so they were deep in kinematics. Computer Vision was working on satellite imagery. Medical AI was adapting a vision-language model to biomedical images and running straight into the domain-adaptation problems Mohammad Asadi had described on Thursday.',
      'Four unrelated problems, and every one of us had stalled in the same place. The general-purpose model performs worse on your specific task than the demo led you to expect, and the actual work is closing that gap without fooling yourself about how far you have closed it.',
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
      'Monday covered evaluation, and it was the most useful day of the two weeks. We started with why accuracy misleads you. If 95% of your examples carry one label, a model that guesses that label every single time scores 95% and has learned nothing whatsoever. There is far more real news in the world than fabricated news, so this was about to be my problem specifically.',
      'Then came precision and recall, taught by argument instead of by formula. Screening for a malignant tumour, the room converged on recall, because missing a cancer costs more than a false alarm that sends someone for one more test. Predicting guilt in a criminal case, we split. One student argued for precision on the grounds that a wrongful conviction follows a person for the rest of their life in a way an acquittal never does, and nobody had a good answer to that. There is no universally correct choice here, only a decision about which kind of error you are willing to live with, and that decision belongs to whoever carries the cost rather than to whoever writes the code.',
      'The idea that redirected my whole project was internal versus external validity. A strong score on your own held-out test set proves exactly one thing, which is that you beat your own earlier attempts on data you collected yourself. External validity asks whether the model still works on data from somewhere you have never been. That is the only version of the question that matters if anyone is going to use the thing.',
      'I took two results to the mentors that afternoon. The first was my six-class LIAR classifier, which was doing badly, with macro F1 between 0.22 and 0.36. The fix had nothing to do with hyperparameters. Those six labels are ordinal, so when the truth is barely-true, guessing false and guessing pants on fire are not equally wrong, and yet a classifier punishes both mistakes identically. Predicting a score along a continuum and grading it with Spearman correlation fits the shape of the problem. Classification never did.',
      'The second result was a fine-tuned model returning 1.00 on every metric.',
    ],
    quote: {
      text: 'It’s found a hack. It’s definitely found a hack. Somewhere in here it’s found a hack. Go find what the hack is and remove it.',
      cite: 'My mentor, about four seconds after seeing a perfect score',
    },
    after: [
      'He was right, and the hack turned out to be proper nouns. Reuters copy and blog copy write about different people in different places, so a classifier can work out which pile an article came from by recognising the names in it, without reading a single thing about how the piece was put together. My model was identifying newsrooms. It was never reading writing.',
      'The fix was to take the names away before the model ever saw them. I ran every article through named-entity recognition and swapped each person, organisation, place, date and money amount for a category tag, so a story about a finance minister became a story about [PERSON] at [ORG], quoted on [DATE]. What survives that is rhythm, punctuation and word choice, which is the thing I had wanted to measure from the beginning.',
      'This corpus usually gets reported at around 99% accuracy. Masked, it came back at 94.2%, with 0.944 F1 on the fake class across 8,980 held-out articles. Losing five points felt bad for about an hour, and then it stopped feeling bad, because the first number was measuring my data and the second one was measuring my model.',
      'I asked what score I should be aiming for. The answer was that no such number exists on its own. A browser extension that shows a soft warning is advisory, and 0.7 might be plenty, because the cost of being wrong is somebody ignoring a banner. A system that feeds into a diagnosis carries a different cost and needs a different threshold. You choose the metric and the target once you understand what happens when the model is wrong, not before.',
    ],
  },
  {
    id: 'day-09', index: '09', date: 'TUE 28 JUL',
    kicker: 'ARCHITECTURES',
    title: 'Every architecture is an\nargument about language.',
    art: '/img/ai4all/day-09.png',
    artAlt: 'Three rows: a sequential chain, a sliding window, and a fully connected attention mesh',
    body: [
      'Tuesday covered neural architectures, and it explained the ceiling I had been hitting all week. Under a bag-of-words representation, the phrase not fake is just the word not and the word fake dropped into the same bucket with nothing connecting them. Every model I had trained up to that point was counting vocabulary rather than reading sentences.',
      'The example that made it land was this: the movie seemed boring at first, but then it became surprisingly good. Word counting is stuck there. It sees boring, it sees good, and it has no way to work out which one wins. A recurrent network reads left to right and carries a hidden state forward, so it turns negative at boring and starts reversing at but. A convolutional network slides a window across the text, so boring at first gets weighed as one unit instead of three unrelated words, and a pooling layer decides which phrases carry the weight.',
      'Transformers throw out sequential reading altogether. By the time a recurrent network reaches surprisingly, the phrase boring at first sits five words back and has been diluted by everything in between. Attention lets surprisingly look straight back at it, because that is where the meaning of the sentence actually lives. Each architecture is a claim about what matters in language: how often words appear, what order they come in, or which distant words belong together. You commit to one of those claims before you write a line of code.',
      'In the afternoon Yuejiag Liu talked to us about robotics, we toured the Stanford Robotics Center, and Bo Young Lee from AI4ALL National spoke at the end of the day.',
    ],
  },
  {
    id: 'day-1011', index: '10', date: 'WED 29 — THU 30 JUL',
    kicker: 'BUILD',
    title: 'The part that never\nmakes the summary.',
    art: '/img/ai4all/day-10.png',
    artAlt: 'A tangled line gradually resolving into a straight path',
    body: [
      'Two full working days, and I want to describe them honestly, because this is what most of research turns out to be and none of it makes a highlight reel.',
      'I put the entity masking into the preprocessing properly, which meant running all 44,898 articles back through it and then retraining every model, because none of the old numbers could be compared with the new ones. I rebuilt the LIAR component as a regression along the lines the mentors had suggested on Monday. Then I cut two pieces of the project I liked and could not defend in an eight-minute presentation, which was the least enjoyable decision of the week and probably the most valuable one.',
      'None of that produces a sentence worth reading. All of it is why the result held up on Friday.',
    ],
  },
  {
    id: 'day-12', index: '12', date: 'FRI 31 JUL',
    kicker: 'PRESENTATIONS',
    title: 'The demo ran.',
    art: '/img/ai4all/day-12.png',
    artAlt: 'A presentation screen showing a rising result in front of an audience',
    body: [
      'Each cohort presented to Stanford faculty, to the mentors, and to each other. I walked through the fake news detector: cleaning 44,898 articles, clustering them with TF-IDF and K-Means to work out what fabricated news is even about before trying to classify it, masking every named entity so the model could not win by recognising newsrooms, using log-odds to surface the vocabulary that actually separates the two classes, then training Multinomial Naive Bayes and Logistic Regression and comparing them. On 8,980 held-out articles it came back at 94.2% accuracy and 0.944 F1 on the fake class, against the roughly 99% this corpus hands you if you leave the names in. The live demo ran, which I had not been taking for granted.',
      'I also showed the terms it leans on, because that is the part I trust most. Shocking, wake up, so-called, folks and disgusting push an article toward fake. According to, said in a, percent, officials and statement pull it toward real. Which is also the honest limit of the whole thing: a carefully written lie reads as real to this model, and a clumsy true story reads as fake. It scores register, never truth.',
      'Then we watched the other three cohorts. Robotics showed a working simulation of an arm that sorts objects. Computer Vision showed the satellite imagery work. Medical AI showed their adapted vision-language model. Two weeks earlier those three projects and mine could not have looked less alike, and by Friday all four presentations were making the same argument. There is a gap between a model that scores well and a model that works, and closing it honestly is the actual job.',
    ],
  },
]

export const takeaways = [
  {
    title: 'Confidence is not evidence',
    body: 'I watched a researcher show that leading models will describe and then diagnose a medical image nobody ever gave them. Four days later my own model handed me a perfect score for recognising which newsroom an article came from. How certain a system sounds tells you nothing about whether it is right, so I now check the results I like best before I check the rest.',
  },
  {
    title: 'The model is rarely the hard part',
    body: 'Most of the difficulty sits around the model rather than inside it. You have to know what your data never recorded, and you have to pick a metric that matches what it costs to be wrong. A system that raises twelve alerts inside a fifteen-minute appointment has helped nobody, however accurate each one of those alerts is.',
  },
  {
    title: 'Simple methods deserve more respect',
    body: 'Naive Bayes assumes that every word in a sentence is independent of every other word, which is obviously false about English, and it still gave me my most trustworthy numbers. One of the faculty told us logistic regression handles the overwhelming majority of real problems, and nothing I built in those two weeks argued with him.',
  },
]

export const thanks =
  'My thanks to Mei Tan and Varun Mangla, who taught our cohort and were honest with me about my results in a way that made me want to fix them. To the Stanford faculty and graduate researchers who gave their time to teach high school students. To Stanford HAI, the AI4ALL team and Dr. Fei-Fei Li for building a program that treats us as capable of real work. And to my cohort, who came from across the country and around the world.'
