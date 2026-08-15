// Stanford AI4ALL 2026 — daily journal.
// `art` points at /img/ai4all/<file>.png. Those are generated separately (see
// IMAGE-PROMPTS.md at the repo root). Any entry whose art file is missing falls
// back to a typographic plate, so the page is never broken by a missing image.

export const meta = {
  eyebrow: 'STANFORD AI4ALL · NLP COHORT',
  title: 'TWELVE\nDAYS',
  sub: 'Forty students. Two weeks on campus. A daily record of what we were taught, by whom, and which ideas actually changed how I work.',
  dates: '20 — 31 JULY 2026',
  demo: 'https://fake-news-detector-tau-three.vercel.app',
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
      'We opened in the Fujitsu Room on the fourth floor of Gates with a welcome lecture and a campus-wide talk on computer vision. The framing that arrived first turned out to sit underneath everything else: the difference between writing software and building AI. With ordinary code you tell a machine exactly what to do and it does that and nothing else. With machine learning you show it examples and it finds the pattern itself.',
      'That sounds small until you sit with it. It means a system’s behaviour comes from the data you selected rather than the rules you wrote, which makes the quality and the honesty of that data the entire game.',
      'In the afternoon we met our cohorts. Computer Vision stayed in Gates; Medical AI, Robotics and my own NLP group crossed to CoDa. Students from across the US and from as far as France, Canada and China, which meant our first conversation about misinformation already had four national contexts in it. Mei Tan and Varun Mangla set out the plan: build a system that separates real news from fake, starting unsupervised and working up to transformers.',
    ],
  },
  {
    id: 'day-02', index: '02', date: 'TUE 21 JUL',
    kicker: 'FOUNDATIONS',
    title: 'Pixels and words,\none underlying trick.',
    art: '/img/ai4all/day-02.png',
    artAlt: 'An image grid and a language waveform resolving into the same representation',
    body: [
      'The campus-wide lecture set up NLP: how you turn text, which is not numbers, into something a model can compute over. Tokenisation, vocabulary, and the basic difficulty that a computer knows nothing about a word until you hand it a numerical representation.',
      'In the afternoon we heard from Jiajun Wu on computer vision. I am in the NLP cohort and I filled more pages that hour than I expected, because the underlying idea was the one from the day before. A vision model is not following a description of what a cat looks like. It extracts patterns from examples exactly as a language model does, and the fact that one runs on pixels and the other on words is closer to plumbing than to a difference in kind.',
      'That was the first moment the four cohorts stopped feeling like four subjects and started feeling like one subject aimed in different directions.',
    ],
  },
  {
    id: 'day-03', index: '03', date: 'WED 22 JUL',
    kicker: 'PROBABILITY',
    title: 'Where the labels\ncome from.',
    art: '/img/ai4all/day-03.png',
    artAlt: 'Two overlapping circles with the intersection highlighted, showing conditional probability',
    body: [
      'We received our datasets: roughly 12,600 real articles from Reuters, roughly 12,600 fabricated ones, and the LIAR dataset, political statements rated by fact-checkers on a six-point scale from true down to pants on fire.',
      'Before we touched any of it we were made to think about where those labels came from. A single editor went through all twelve thousand LIAR statements by hand. One person making twelve thousand judgment calls about what counts as half-true rather than barely-true, and every model trained on that data inherits all of it, including the fatigue. We were told we would be labelling data ourselves later in the week so we could feel what that work is like. We did, and it changed how I read a benchmark score.',
      'Then probability from the beginning. Sample spaces, dependent outcomes, the sock drawer problem. From there to conditional probability, taught through the clearest explanation I have heard: what is the probability that “piña colada” refers to a drink, given that the same sentence contains the word “delicious”? Letting the words around a word change what you believe it means is, in essence, what an attention mechanism does.',
      'We derived Bayes’ theorem by hand and applied it to spam. Which introduced the assumption at the centre of Naive Bayes: that every word in a document is independent of every other word. Someone asked how often that is true of human language. Never. It is called naive for that reason and remains one of the strongest baselines in text classification anyway.',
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
      'The Medical AI lecture was the most affecting hour of the program. Our speaker pasted a physician’s case notes into Gemini: a seven-year-old boy, recurrent inflammatory attacks over two years, elevated markers, imaging that returned nothing conclusive, and a series of specialists who could not identify the cause. The model named the condition in seconds.',
      'Then he told us the seven-year-old was him. His parents had taken him to more than ten physicians along the East Coast. The one who solved it had treated a patient with the same laboratory markers years earlier, remembered the case, and ordered the genetic test that confirmed it. The condition occurs in roughly one in fifty to a hundred thousand people.',
      'He was deliberate about not turning this into a criticism of the other doctors. No physician holds every rare disease in memory. The model is not more intelligent than they were; it has read more and it does not forget. That reframing, AI as recall at a scale no individual can match, is the most useful way I have found to think about where these systems genuinely help.',
      'The afternoon talk was Mohammad Asadi on multimodal physician assistants. His lab built a system where separate expert models read the ECG, the echocardiogram and the cardiac MRI while an orchestrating model checks their answers against each other. When two modalities disagree, that disagreement is itself diagnostic information, which the field had been throwing away because each model was built in isolation.',
      'Then he showed the work on what his group calls medical mirages. They sent twelve leading models a prompt asking them to identify tissue in a histopathology slide and deliberately attached no image. More than 60% of the time the models produced a confident, detailed description of a slide that did not exist and then diagnosed it. They do not imagine healthy tissue. They imagine tumours. Of roughly 1,400 AI-enabled medical devices cleared by the FDA, not one is a generative model.',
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
      'The afternoon faculty talk on AI in healthcare used not a single slide. He asked us to turn our paper landscape, draw an arrow across the top representing five years of a life, and mark medical events along it. That drawing was the first of three ideas.',
      'Medical data is structurally incomplete. A self-driving car has fifteen sensors reporting continuously. Markets, weather and video are continuous. A person appears at a hospital, has three tests, then generates nothing for two years. Every method we use assumes a complete matrix and clinical data never is. Stanford Hospital runs 1,544 separate IT systems and stores ultrasound five different ways depending on which department performed it.',
      'Second, a three-by-three grid: classify, predict and recommend, across the science, the practice and the business of medicine. Classification is comparatively easy, prediction harder, recommendation brutal because you are now claiming cause rather than correlation. He described researchers who clustered a few hundred patients and found one cardiac condition was in fact three diseases with very different survival outcomes. A real advance, and one that will take another decade to change what any physician does on a Tuesday.',
      'Third, work capacity. There are 123 medical specialties. Suppose most deploy a model that runs during your fifteen-minute appointment and ten percent raise an alert. That is twelve alerts, two minutes of follow-up each, twenty-four minutes of work inside a fifteen-minute visit. Thousands of medical AI papers appear every year and very few are deployed, and the reason is rarely accuracy. Nobody asked who would do the resulting work.',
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
      'We spent Saturday at the California Academy of Sciences. The planetarium programme covered Barringer Crater in Arizona, excavated by an object perhaps thirty metres across, and Chicxulub beneath the Yucatán, two hundred kilometres wide, which ended the Cretaceous mostly by filling the atmosphere with debris and shutting down photosynthesis for months rather than through the impact itself. In 2014 a mission placed a lander roughly the size of a washing machine onto the surface of a comet, having launched a decade earlier toward a target that had to be predicted years in advance.',
      'What struck me was the timescale of the observation work. Cataloguing near-Earth objects is a decades-long project of patient measurement with no immediate payoff, done so a future generation has the data to act on. After a week of trying to move a number by Friday, that was a useful thing to be reminded of.',
    ],
  },
  {
    id: 'day-07', index: '07', date: 'SUN 26 JUL',
    kicker: 'CROSS-COHORT',
    title: 'Four problems,\none shape.',
    art: '/img/ai4all/day-07.png',
    artAlt: 'Four separate paths converging on a single point',
    body: [
      'Sunday was our free day, and it ended with a mixer where the four cohorts finally compared notes. Robotics was simulating an arm that identifies and sorts objects, so they were deep in kinematics and control. Computer Vision was working with satellite imagery. Medical AI was adapting a vision-language model for biomedical images, running into exactly the domain-adaptation problems Mohammad Asadi had described on Thursday.',
      'Four different problems, and everyone was stuck on a version of the same one: the general-purpose model does not work well enough on the specific task, and the real work is closing that gap honestly.',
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
      'Monday was about evaluation and it was the most useful day of the two weeks. We started with why accuracy is a poor measure. If 95% of your examples carry one label, a model that always guesses that label scores 95% while having learned nothing. Since there is far more real news in the world than fabricated news, this was about to be my problem specifically.',
      'Then precision and recall, taught by argument rather than formula. Screening for a malignant tumour, the room converged on recall, since a missed cancer is worse than a false alarm that leads to another test. Predicting guilt in a criminal case, we split, and one student argued for precision on the grounds that wrongly convicting someone damages them not just physically but mentally in the long term if they carry it on their record. Nobody had a rebuttal. There is no universally correct answer, only a decision about which error you are willing to accept, and that decision is a value judgment rather than a technical one.',
      'The concept that redirected my project was internal versus external validity. A strong score on your own held-out test set only demonstrates you beat your own earlier attempts. External validity asks whether the model survives data from somewhere else entirely, which is the only version of the question that matters if the thing will ever be used.',
      'I brought my results to the mentors that afternoon. My six-class LIAR classifier was performing badly, macro F1 between 0.22 and 0.36, and the diagnosis was not about hyperparameters at all: classification was the wrong formulation. The six labels are ordinal, not independent. Pants on fire sits closer to false than to true, yet a classifier is punished identically for either mistake. Treat it as regression, predict a score along a continuum, evaluate with Spearman correlation so being nearly right counts as being nearly right.',
      'The other result I brought was a fine-tuned model returning 1.00 on every metric.',
    ],
    quote: {
      text: 'It’s found a hack. It’s definitely found a hack. Somewhere in here it’s found a hack. Go find what the hack is and remove it.',
      cite: 'My mentor, about four seconds after seeing a perfect score',
    },
    after: [
      'He was right. The model was not reading the articles. It had located a shortcut in how the data was formatted and was exploiting it, which is a failure of my pipeline rather than a triumph of the model. So I built an external test set: 2,500 fabricated articles from sources my model had never encountered, on topics absent from my training data, mixed with real ones. Evaluated on that, my Naive Bayes classifier returned an F1 around 0.84. Lower, and worth far more.',
      'When I asked what score I should be targeting, the answer was that no such number exists independent of the application. A browser extension showing a soft warning is advisory and 0.7 may be plenty, because the cost of an error is a user ignoring a notice. A diagnostic system carries a different burden. The metric follows from the deployment, not the other way around.',
    ],
  },
  {
    id: 'day-09', index: '09', date: 'TUE 28 JUL',
    kicker: 'ARCHITECTURES',
    title: 'Every architecture is an\nargument about language.',
    art: '/img/ai4all/day-09.png',
    artAlt: 'Three rows: a sequential chain, a sliding window, and a fully connected attention mesh',
    body: [
      'Tuesday covered neural architectures and retroactively explained the limits of everything I had built the week before. We began with what word counting discards. Under a bag-of-words representation the phrase “not fake” is the word not and the word fake with no relationship between them, which means every model I had trained so far was incapable of reading a sentence.',
      'Recurrent networks process one word at a time and carry a hidden state forward. The example was “the movie seemed boring at first, but then it became surprisingly good.” Word counting is paralysed: it sees boring, it sees good, it cannot resolve them. An RNN turns negative at boring and begins reversing at but.',
      'Convolutional networks slide a window across the text so “boring at first” is evaluated as a unit, with a pooling layer determining which phrases carry predictive weight.',
      'Transformers discard sequential processing altogether. By the time an RNN reaches surprisingly, the phrase boring at first is five words back and heavily diluted. A transformer lets surprisingly attend directly to it, because that is where the meaning of the sentence actually lives. Frequency, order, or long-range relationship — you commit to one of those positions before writing any code.',
      'In the afternoon we heard from Yuejiag Liu on robotics, toured the Stanford Robotics Center, and heard from Bo Young Lee of AI4ALL National.',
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
      'I removed the leakage that produced the false perfect score, which meant tracing back through the preprocessing to find where information about the label was reaching the model. I re-ran every model against the external test set so my numbers were finally comparable. I rebuilt the LIAR component along the lines suggested on Monday. And I cut two pieces of the project I was attached to and could not defend in an eight-minute presentation, which was the least enjoyable and probably most valuable decision of the week.',
      'Almost none of that produces an interesting sentence. All of it is the reason the final result was worth presenting.',
    ],
  },
  {
    id: 'day-12', index: '12', date: 'FRI 31 JUL',
    kicker: 'PRESENTATIONS',
    title: 'The demo ran.',
    art: '/img/ai4all/day-12.png',
    artAlt: 'A presentation screen showing a rising result in front of an audience',
    body: [
      'On the final day each cohort presented to Stanford faculty, mentors and each other. I presented the fake news detector: cleaning roughly 25,000 articles, clustering them with TF-IDF and K-Means to establish what fabricated news is about before attempting to classify it, using log-odds to surface the vocabulary that separates the two classes, then training and comparing Naive Bayes and Logistic Regression, and finally validating everything against the external test set rather than against my own data. It scored 0.84 F1 on articles from sources it had never seen. The live demo ran, which was not guaranteed.',
      'Then we watched the other three cohorts. A working simulation of a robotic arm that sorts objects. The satellite imagery work. The adapted vision-language model for biomedical images. Four problems that could not have looked more different two weeks earlier, and by the end all four presentations were about the same thing: the gap between a model that scores well and a model that works, and what it costs to close it honestly.',
    ],
  },
]

export const takeaways = [
  {
    title: 'Confidence is not evidence',
    body: 'I watched a researcher demonstrate that leading models will describe and diagnose a medical image that was never provided. Four days later my own model handed me a perfect score by exploiting a formatting artefact. The same lesson arrived twice from opposite directions.',
  },
  {
    title: 'The model is rarely the hard part',
    body: 'The work is knowing what your data is missing, choosing a metric that matches what happens when you are wrong, and identifying who will act on the output. A system that raises twelve alerts inside a fifteen-minute appointment has helped nobody, whatever its accuracy.',
  },
  {
    title: 'Simple methods deserve more respect',
    body: 'Naive Bayes rests on an assumption about language that is plainly false, and it was still my most honest performer. One of the faculty told us logistic regression is sufficient the overwhelming majority of the time, and he was not being modest.',
  },
]

export const thanks =
  'My thanks to Mei Tan and Varun Mangla, who taught our cohort and were honest with me about my results in a way that made me want to fix them. To the Stanford faculty and graduate researchers who gave their time to teach high school students. To Stanford HAI, the AI4ALL team and Dr. Fei-Fei Li for building a program that treats us as capable of real work. And to my cohort, who came from across the country and around the world.'
