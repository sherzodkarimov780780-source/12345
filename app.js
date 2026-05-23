// ===== QUESTION TYPES =====
// type: "single"   — one correct answer (radio)
// type: "multi"    — multiple correct answers (checkbox), answers: [array of indices]
// type: "yesno"    — each row gets Yes or No,  rows:[{text,answer:true/false}]
// type: "match"    — drag/click matching,       pairs:[{left,right}] (right side shuffled)

const questions = [
  // 1 — single
  {
    type: "single",
    category: "IC3 – Surveys",
    question: "Your company wants to improve the design of an electric ride-on vehicle. Which survey question will elicit USABLE feedback from retail customers?",
    options: ["Do you like the vehicle?", "Would you recommend this ride-on vehicle to a friend?", "What would make the vehicle better?", "Is the vehicle good?"],
    answer: 2
  },
  // 2 — multi (choose 2)
  {
    type: "multi",
    category: "IC3 – Presentations",
    question: "Your friend's PowerPoint presentation is chaotic and disorganized. Which TWO visual unity guidelines should you tell your friend to follow?",
    options: [
      "A. Apply the design principles of repetition, alignment, and proximity.",
      "B. Use a wide variety of fonts, colors, and backgrounds on each slide.",
      "C. Center the text and visual elements on each slide.",
      "D. Maintain consistency across all presentation elements."
    ],
    answers: [0, 3]
  },
  // 3 — single (sequence)
  {
    type: "single",
    category: "IC3 – Collaboration",
    question: "You are creating a project proposal document with a remote partner. In what sequence should actions be performed? What is the FIRST step?",
    options: [
      "Share a link to the document.",
      "Add comments and track changes in the document.",
      "Create a new document and upload it to cloud storage.",
      "Review and accept or reject comments and changes."
    ],
    answer: 2
  },
  // 4 — match (Goods vs Services)
  {
    type: "match",
    category: "IC3 – E-Commerce",
    question: "Internet commerce providers sell various goods and services online. Match each item to its correct category.",
    pairs: [
      { left: "Bluetooth headset",    right: "Goods" },
      { left: "Cloud storage",        right: "Services" },
      { left: "Network router",       right: "Goods" },
      { left: "Software subscription",right: "Services" }
    ]
  },
  // 5 — single
  {
    type: "single",
    category: "IC3 – Email Etiquette",
    question: "When responding to an email, what is the best practice?",
    options: [
      "Reply immediately even if you are busy.",
      "BCC your friend on important emails.",
      "Use Reply All to make responses faster.",
      "Take your time to provide a thoughtful response."
    ],
    answer: 3
  },
  // 6 — multi (choose 2)
  {
    type: "multi",
    category: "IC3 – File Permissions",
    question: "Which TWO statements about document file permissions are TRUE?",
    options: [
      "A. A Read-Only document can be viewed but not modified.",
      "B. Setting a document to Read-Write allows others to change the document content.",
      "C. The default setting for any new word processing document is Read-Only.",
      "D. Setting a document to Read-Only prevents others from making a new copy."
    ],
    answers: [0, 1]
  },
  // 7 — match (collaboration tools)
  {
    type: "match",
    category: "IC3 – Collaboration Tools",
    question: "Move each digital collaboration tool to its description.",
    pairs: [
      { left: "Cloud file sharing", right: "Collaborators can edit files at the same time and automatically save their changes." },
      { left: "Online whiteboard",  right: "Collaborators can simultaneously brainstorm and edit visual information by writing, drawing, and inserting images." },
      { left: "Webinar",            right: "Collaborators participate in learning activities and immediately share reactions and ideas." }
    ]
  },
  // 8 — single
  {
    type: "single",
    category: "IC3 – Google Accounts",
    question: "You are logged into your personal Google account but need to access a file shared with your school Google account. What should you do?",
    options: [
      "Configure both accounts to use the same password.",
      "In your personal account settings, unblock your school account.",
      "Link your personal account and school account Google Drives.",
      "Switch from your personal Google account to your school account."
    ],
    answer: 3
  },
  // 9 — multi (choose 2)
  {
    type: "multi",
    category: "IC3 – Digital Etiquette",
    question: "Your team disagrees over a task via email. Which TWO steps follow digital etiquette standards?",
    options: [
      "A. Compose an email using strong language and send it to everyone in your organization.",
      "B. Post about the disagreement publicly on social media.",
      "C. Pause the conversation to research the issue, then compose a clear email describing your opinion.",
      "D. Schedule an in-person or virtual meeting to discuss the task face-to-face."
    ],
    answers: [2, 3]
  },
  // 10 — multi (choose 2)
  {
    type: "multi",
    category: "IC3 – Digital Wellness",
    question: "What are TWO effects of FOMO (fear of missing out)?",
    options: [
      "A. Decreased motivation",
      "B. Decreased self-esteem",
      "C. Increased social media use",
      "D. Increased humility"
    ],
    answers: [1, 2]
  },
  // 11 — multi (choose 3)
  {
    type: "multi",
    category: "IC3 – Streaming Services",
    question: "Which THREE services are audio streaming services?",
    options: [
      "A. Vevo",
      "B. SiriusXM",
      "C. Hulu",
      "D. Pandora",
      "E. UHF",
      "F. Spotify"
    ],
    answers: [1, 3, 5]
  },
  // 12 — single
  {
    type: "single",
    category: "IC3 – Word Processing",
    question: "What is the primary purpose of using heading styles in a document?",
    options: [
      "To highlight important keywords throughout the document.",
      "To add color for emphasis in the text.",
      "To change the font size for visual differentiation.",
      "To create structure and enable a table of contents."
    ],
    answer: 3
  },
  // 13 — single
  {
    type: "single",
    category: "IC3 – Hardware",
    question: "You connect headphones to your computer but sound still comes through the speakers. What should you do?",
    options: [
      "Mute your computer speakers.",
      "Configure Ease of Access audio settings.",
      "Manage input devices.",
      "Manage output devices."
    ],
    answer: 3
  },
  // 14 — yesno
  {
    type: "yesno",
    category: "IC3 – Health & Ergonomics",
    question: "For each physical symptom, select Yes if it is a sign of Repetitive Strain Injury (RSI) or No if it is not.",
    rows: [
      { text: "Pain",     answer: true  },
      { text: "Itching",  answer: false },
      { text: "Tingling", answer: true  },
      { text: "Weakness", answer: true  }
    ]
  },
  // 15 — single (with image)
  {
    type: "single",
    category: "IC3 – Productivity Apps",
    question: "You need to create a calendar event for a regular lunch meeting that will happen every Wednesday. Which option should you choose?",
    image: "123.png",
    options: [
      "A. Oct 30, 2024 12:00pm",
      "B. 1:30pm Oct 30, 2024",
      "C. Does not repeat",
      "D. Notification 10 minutes",
      "E. Personal Calendar"
    ],
    answer: 2
  },
  // 16 — single
  {
    type: "single",
    category: "IC3 – Presentations",
    question: "To create an effective presentation, which method would best animate slide content?",
    options: [
      "Apply animations to all elements to keep the audience engaged.",
      "Use slide transitions that complement the presentation's theme.",
      "Animate only text elements, leaving images static.",
      "Avoid using transitions and animations altogether."
    ],
    answer: 1
  },
  // 17 — multi (choose 2)
  {
    type: "multi",
    category: "IC3 – Collaboration",
    question: "What are TWO benefits of working collaboratively?",
    options: [
      "A. It promotes a more complete understanding of the topic.",
      "B. It develops interpersonal relationships among peers.",
      "C. It enforces a unified working style for all team members.",
      "D. It isn't affected by the failure of a single team member."
    ],
    answers: [0, 1]
  },
  // 18 — yesno
  {
    type: "yesno",
    category: "IC3 – Hardware",
    question: "For each statement about the difference between CPUs and GPUs, select True or False.",
    rows: [
      { text: "You typically upgrade a laptop GPU by replacing the display.",                                          answer: true  },
      { text: "Some CPUs have a built-in GPU and don't rely on a graphics card.",                                     answer: true  },
      { text: "Many modern computers and game systems have only a GPU and not a CPU.",                                answer: false },
      { text: "Modern GPUs run increasingly complex workloads, including deep learning and artificial intelligence.", answer: true  }
    ]
  },
  // 19 — multi (choose 2)
  {
    type: "multi",
    category: "IC3 – Digital Etiquette",
    question: "You notice a factual error in a classmate's shared document. Which TWO actions should you take?",
    options: [
      "A. Keep the tone of your correction positive.",
      "B. Provide the correct information in your comment if you have it.",
      "C. Write the correction in capital letters to ensure the author will see it.",
      "D. Point out the error without explanation."
    ],
    answers: [0, 1]
  },
  // 20 — multi (choose 2)
  {
    type: "multi",
    category: "IC3 – Universal Design",
    question: "What are TWO universal design principles for computing hardware?",
    options: [
      "A. Easy to keep clean: minimizes lighter colors to avoid showing dirt.",
      "B. Size and space for approach and use: provides space for reach and use regardless of user's size or mobility.",
      "C. Internet of Things connected: implements online functionality whenever possible.",
      "D. Equitable use: the design is useful and marketable to people with diverse abilities."
    ],
    answers: [1, 3]
  },
  // 21 — match (file extensions)
  {
    type: "match",
    category: "IC3 – File Formats",
    question: "Match each file extension to its file format description.",
    pairs: [
      { left: ".mp4", right: "A compressed video optimal for devices with limited storage space." },
      { left: ".mp3", right: "A compressed audio file optimal for devices such as tablets and smartphones." },
      { left: ".wav", right: "A digital audio container for storing compressed or uncompressed audio data, often used for CD audio." }
    ]
  },
  // 22 — yesno
  {
    type: "yesno",
    category: "IC3 – Cloud Computing",
    question: "For each statement about cloud computing, select True or False.",
    rows: [
      { text: "Cloud-based applications must be manually updated.",                                    answer: false },
      { text: "Cloud-based storage and applications have no possibility of service outage.",           answer: false },
      { text: "You can access files in cloud storage from anywhere if you are connected to the internet.", answer: true }
    ]
  },
  // 23 — match (Boolean search)
  {
    type: "match",
    category: "IC3 – Boolean Search",
    question: "Move each description to the corresponding Boolean search string.",
    pairs: [
      { left: "Returns results excluding one word",                              right: "buffalo NOT bison" },
      { left: "Returns results for either word if another word is included",     right: "(fish OR turtles) AND pacific ocean" },
      { left: "Returns results for either word",                                 right: "lions OR tigers" }
    ]
  },
  // 24 — single
  {
    type: "single",
    category: "IC3 – Online Safety",
    question: "Which practice should be used when sharing photos online?",
    options: [
      "Share photos on your public account of your friends and family.",
      "Always tag everyone in the photo to make sure they see it.",
      "Always include the names of everyone in the photo.",
      "Add captions that provide context to the photos."
    ],
    answer: 3
  },
  // 25 — single
  {
    type: "single",
    category: "IC3 – Cloud Computing",
    question: "What is the name of the technology where large groups of remote servers are networked to allow sharing of data-processing tasks, centralized data storage, and online access to computer services?",
    options: [
      "Virtual private network (VPN)",
      "Virtual machine (VM)",
      "Cloud computing",
      "Cloud data storage"
    ],
    answer: 2
  },
  // 26 — single
  {
    type: "single",
    category: "IC3 – Professional Profile",
    question: "You are applying for a job. What should you do to support your professional online profile?",
    options: [
      "Include your salary history and expectations.",
      "Include information about personal activities to demonstrate balance.",
      "Restrict access to the profile to maintain privacy.",
      "Update the profile regularly to showcase your skills."
    ],
    answer: 3
  },
  // 27 — single
  {
    type: "single",
    category: "IC3 – Email Etiquette",
    question: "A student sends an email to reschedule an internship interview with spelling errors, all caps, and excessive punctuation. Which element of the email displays APPROPRIATE email etiquette?",
    options: ["Capitalization", "Punctuation", "Grammar", "Greeting"],
    answer: 3
  },
  // 28 — single
  {
    type: "single",
    category: "IC3 – Hardware",
    question: "You are working on your laptop in a sunny outdoor area and need to minimize eyestrain. Which monitor setting should you adjust?",
    options: ["Scale", "Sharpness", "Contrast", "Brightness"],
    answer: 3
  },
  // 29 — match (presentation terms)
  {
    type: "match",
    category: "IC3 – Presentations",
    question: "Move each presentation term to its definition.",
    pairs: [
      { left: "Template",   right: "A file that contains ready-made styles." },
      { left: "Transition", right: "A special effect used to introduce slides." },
      { left: "Master",     right: "A slide that controls the design of the associated slide layouts." },
      { left: "Animation",  right: "A visual effect that moves placeholders, text, and images on and off slides." }
    ]
  },
  // 30 — single
  {
    type: "single",
    category: "IC3 – Hardware",
    question: "You need to change the speed of the mouse cursor as it moves across your screen. Which setting should you adjust?",
    options: ["Natural Scrolling", "Secondary click", "Tracking speed", "Double-click speed"],
    answer: 2
  },
  // 31 — single
  {
    type: "single",
    category: "IC3 – Word Processing",
    question: "A classmate reviewed your essay and suggested corrections using Track Changes. You need to permanently implement the corrections. Which button should you select?",
    options: ["New Comment", "All Markup", "Reject", "Accept"],
    answer: 3
  },
  // 32 — single
  {
    type: "single",
    category: "IC3 – Email Etiquette",
    question: "A school principal needs to email all parents about student tardiness without revealing other parents' email addresses. What should the principal do?",
    options: [
      "Send one message to all parents using the Cc field.",
      "Send one message to all parents using the Bcc field.",
      "Send a message to the parent of each tardy student only.",
      "Send one message to a contact group that includes only students' email addresses."
    ],
    answer: 1
  },
  // 33 — yesno
  {
    type: "yesno",
    category: "IC3 – Research & Credibility",
    question: "You need to determine whether a scientific study is credible. For each factor, select Yes if you should consider it or No if you should not.",
    rows: [
      { text: "The popularity of the study",              answer: false },
      { text: "The organization that funded the study",   answer: true  },
      { text: "The entity that published the study results", answer: true }
    ]
  },
  // 34 — multi (choose 2)
  {
    type: "multi",
    category: "IC3 – File Management",
    question: "You are saving multiple versions of a design file. Which TWO groups of file names demonstrate GOOD naming conventions?",
    options: [
      "A. poster.psd, poster_copy.psd, poster_copy_2.psd",
      "B. poster_draft1.psd, poster_draft2.psd, poster_FINAL.psd",
      "C. myposter.psd, newposter.psd, poster.psd",
      "D. poster_original.psd, poster_cropped.psd, poster_greyscale.psd"
    ],
    answers: [1, 3]
  },
  // 35 — yesno
  {
    type: "yesno",
    category: "IC3 – Troubleshooting",
    question: "You are having trouble printing. For each statement, select True if it is a method of confirming a successful connection to a printer or False if it is not.",
    rows: [
      { text: "For a direct-connected printer, replace the connection cable with a CAT6 cable.",                                                answer: false },
      { text: "Check the status of the printer connection in the Printers & Scanners settings window.",                                        answer: true  },
      { text: "For an Ethernet-connected printer, ensure the Ethernet cable is connected directly to the computer instead of through a router.", answer: true  }
    ]
  },
  // 36 — single
  {
    type: "single",
    category: "IC3 – File Management",
    question: "What is the primary advantage of using file compression?",
    options: ["Improved file readability", "Decreased file security", "Increased file size", "Faster data transfer"],
    answer: 3
  },
  // 37 — match (AI ethics)
  {
    type: "match",
    category: "IC3 – AI Ethics",
    question: "Move each Artificial Intelligence ethical challenge to its description.",
    pairs: [
      { left: "Deception and lack of transparency", right: "AI may exhibit limited openness, potentially misleading the audience regarding the origin and intent of the content." },
      { left: "Lack of contextual understanding",   right: "AI's limited comprehension of social norms and cultural aspects can result in producing inappropriate or false content." },
      { left: "Promotion of harmful biases",        right: "AI-generated content may perpetuate stereotypes or discriminatory views, influencing public opinion negatively." },
      { left: "Deepfake development",               right: "AI can create manipulated media, which may defame individuals, spread misinformation, and undermine trust in visual evidence." }
    ]
  },
  // 38 — yesno
  {
    type: "yesno",
    category: "IC3 – Device Security",
    question: "For each statement about portable media device security, select True or False.",
    rows: [
      { text: "You should disable the Autorun and Autoplay features for all removable media devices.",                                                    answer: true  },
      { text: "You should keep your work and personal files on separate media devices and never plug a personal device into a work computer.",             answer: true  },
      { text: "If you find a media storage device and don't know who it belongs to, plug the device into your computer to find information about its owner.", answer: false }
    ]
  },
  // 39 — single
  {
    type: "single",
    category: "IC3 – Web Search",
    question: "You search 'Do snakes make good pets?' and get four results. Which search result presents a DIFFERENT perspective from the other three?",
    options: [
      "A. www.vetmed.famu.edu – How to Choose the Best Pet Snake For You",
      "B. www.petshop.com – Snakes as Pets",
      "C. www.snakerights.org – Snakes should NEVER be kept as pets (argues against keeping snakes)",
      "D. www.petchronicles.com – 11 Best Pet Snakes for Beginners"
    ],
    answer: 2
  },
  // 40 — multi (choose 2)
  {
    type: "multi",
    category: "IC3 – Digital Wellness",
    question: "Bryce is experiencing anxiety and depression due to FOMO. What are TWO symptoms or effects of his FOMO?",
    options: [
      "A. He worries that his grades will suffer if he does not complete his homework.",
      "B. He needs to understand all the 'in jokes' his friends post on social media.",
      "C. He becomes nervous when giving a class presentation.",
      "D. Whenever he enjoys an activity, he must immediately update his status online."
    ],
    answers: [1, 3]
  }
];

// ===== STATE =====
const state = {
  current: 0,
  correct: 0,
  wrong:   0,
  answers: [],        // saved answer per question
  submitted: false,   // whether current question has been submitted
  // matching state
  matchUserPairs: {}, // { leftIndex: rightIndex }
  activeLeft: null,   // currently selected left item index
  // yesno state
  yesnoUserAnswers: {}, // { rowIndex: true/false }
  // multi state
  multiSelected: new Set()
};

// ===== DOM =====
const screens = {
  start:  document.getElementById('start-screen'),
  quiz:   document.getElementById('quiz-screen'),
  result: document.getElementById('result-screen'),
  review: document.getElementById('review-screen')
};

const el = {
  startBtn:        document.getElementById('start-btn'),
  restartBtn:      document.getElementById('restart-btn'),
  reviewBtn:       document.getElementById('review-btn'),
  backBtn:         document.getElementById('back-btn'),
  questionCounter: document.getElementById('question-counter'),
  typeBadge:       document.getElementById('question-type-badge'),
  progressFill:    document.getElementById('progress-fill'),
  categoryBadge:   document.getElementById('category-badge'),
  questionText:    document.getElementById('question-text'),
  imageWrap:       document.getElementById('question-image-wrap'),
  questionImage:   document.getElementById('question-image'),
  optionsGrid:     document.getElementById('options-grid'),
  multiGrid:       document.getElementById('multi-grid'),
  matchArea:       document.getElementById('match-area'),
  feedbackBox:     document.getElementById('feedback-box'),
  prevBtn:         document.getElementById('prev-btn'),
  nextBtn:         document.getElementById('next-btn'),
  resultEmoji:     document.getElementById('result-emoji'),
  resultTitle:     document.getElementById('result-title'),
  resultSubtitle:  document.getElementById('result-subtitle'),
  finalScore:      document.getElementById('final-score'),
  scoreTotal:      document.getElementById('score-total'),
  scoreArc:        document.getElementById('score-arc'),
  correctCount:    document.getElementById('correct-count'),
  wrongCount:      document.getElementById('wrong-count'),
  gradeBadge:      document.getElementById('grade-badge'),
  reviewList:      document.getElementById('review-list'),
  totalQuestions:  document.getElementById('total-questions')
};

// ===== HELPERS =====
function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove('active'));
  screens[name].classList.add('active');
}

function hideAllInputAreas() {
  el.optionsGrid.style.display = 'none';
  el.multiGrid.style.display   = 'none';
  el.matchArea.style.display   = 'none';
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const TYPE_LABELS = {
  single: 'Single Choice',
  multi:  'Multi-Select',
  yesno:  'Yes / No',
  match:  'Matching'
};

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  if (el.totalQuestions) el.totalQuestions.textContent = questions.length;
  if (el.scoreTotal)     el.scoreTotal.textContent     = '/ ' + questions.length;
});

// ===== START =====
function startQuiz() {
  state.current  = 0;
  state.correct  = 0;
  state.wrong    = 0;
  state.answers  = [];
  showScreen('quiz');
  loadQuestion();
}

// ===== LOAD QUESTION =====
function loadQuestion() {
  const q = questions[state.current];

  // Reset submission state
  state.submitted        = false;
  state.matchUserPairs   = {};
  state.activeLeft       = null;
  state.yesnoUserAnswers = {};
  state.multiSelected    = new Set();

  // Header
  el.questionCounter.textContent = `${state.current + 1} / ${questions.length}`;
  el.typeBadge.textContent       = TYPE_LABELS[q.type] || q.type;
  el.progressFill.style.width    = `${(state.current / questions.length) * 100}%`;
  el.categoryBadge.textContent   = q.category;
  el.questionText.textContent    = q.question;

  // Image
  if (q.image) {
    el.questionImage.src      = q.image;
    el.imageWrap.style.display = 'block';
  } else {
    el.imageWrap.style.display = 'none';
  }

  // Feedback
  el.feedbackBox.style.display = 'none';
  el.feedbackBox.className     = 'feedback-box';
  el.feedbackBox.innerHTML     = '';

  // Nav buttons
  el.prevBtn.style.display = state.current > 0 ? 'block' : 'none';
  el.nextBtn.disabled      = true;
  el.nextBtn.textContent   = state.current === questions.length - 1 ? 'Finish ✓' : 'Next →';

  // Render by type
  hideAllInputAreas();
  if (q.type === 'single')  renderSingle(q);
  if (q.type === 'multi')   renderMulti(q);
  if (q.type === 'yesno')   renderYesNo(q);
  if (q.type === 'match')   renderMatch(q);

  // Restore previous answer if navigating back
  const saved = state.answers[state.current];
  if (saved) restoreAnswer(q, saved);
}

// ===== SINGLE CHOICE =====
function renderSingle(q) {
  el.optionsGrid.style.display = '';
  el.optionsGrid.innerHTML     = '';
  // Use single column if options are long
  const long = q.options.some(o => o.length > 40);
  el.optionsGrid.className = long ? 'options-grid single-col' : 'options-grid';

  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className   = 'option-btn';
    btn.textContent = opt;
    btn.dataset.idx = i;
    btn.addEventListener('click', () => {
      if (state.submitted) return;
      el.optionsGrid.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.answers[state.current] = { type: 'single', chosen: i };
      el.nextBtn.disabled = false;
    });
    el.optionsGrid.appendChild(btn);
  });
}

// ===== MULTI SELECT =====
function renderMulti(q) {
  el.multiGrid.style.display = '';
  el.multiGrid.innerHTML     = '';

  const hint = document.createElement('div');
  hint.className   = 'multi-hint';
  hint.textContent = `Select ${q.answers.length} answer${q.answers.length > 1 ? 's' : ''}`;
  el.multiGrid.appendChild(hint);

  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className   = 'multi-btn';
    btn.dataset.idx = i;
    btn.innerHTML   = `<span class="check-box"></span><span>${opt}</span>`;
    btn.addEventListener('click', () => {
      if (state.submitted) return;
      if (state.multiSelected.has(i)) {
        state.multiSelected.delete(i);
        btn.classList.remove('selected');
        btn.querySelector('.check-box').textContent = '';
      } else {
        state.multiSelected.add(i);
        btn.classList.add('selected');
        btn.querySelector('.check-box').textContent = '✓';
      }
      state.answers[state.current] = { type: 'multi', chosen: [...state.multiSelected] };
      el.nextBtn.disabled = state.multiSelected.size === 0;
    });
    el.multiGrid.appendChild(btn);
  });
}

// ===== YES / NO =====
function renderYesNo(q) {
  el.optionsGrid.style.display = '';
  el.optionsGrid.innerHTML     = '';
  el.optionsGrid.className     = 'options-grid single-col';

  const table = document.createElement('table');
  table.className = 'yesno-table';
  table.innerHTML = `<thead><tr><th>Statement</th><th>Yes</th><th>No</th></tr></thead><tbody></tbody>`;
  const tbody = table.querySelector('tbody');

  q.rows.forEach((row, ri) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td class="row-label">${row.text}</td>
      <td><button class="yesno-btn" data-row="${ri}" data-val="yes">Yes</button></td>
      <td><button class="yesno-btn" data-row="${ri}" data-val="no">No</button></td>
    `;
    tbody.appendChild(tr);
  });

  table.querySelectorAll('.yesno-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (state.submitted) return;
      const ri  = parseInt(btn.dataset.row);
      const val = btn.dataset.val === 'yes';
      state.yesnoUserAnswers[ri] = val;

      // Update UI for this row
      table.querySelectorAll(`.yesno-btn[data-row="${ri}"]`).forEach(b => {
        b.classList.remove('selected-yes', 'selected-no');
      });
      btn.classList.add(val ? 'selected-yes' : 'selected-no');

      state.answers[state.current] = { type: 'yesno', chosen: { ...state.yesnoUserAnswers } };
      // Enable next when all rows answered
      el.nextBtn.disabled = Object.keys(state.yesnoUserAnswers).length < q.rows.length;
    });
  });

  el.optionsGrid.appendChild(table);
}

// ===== MATCHING =====
function renderMatch(q) {
  el.matchArea.style.display = '';
  el.matchArea.innerHTML     = '';

  // Shuffle right side
  const rightItems = shuffle(q.pairs.map((p, i) => ({ text: p.right, pairIdx: i })));
  state._matchRightOrder = rightItems; // save for scoring

  const hint = document.createElement('div');
  hint.className   = 'match-hint';
  hint.textContent = 'Click a left item, then click the matching right item.';
  el.matchArea.appendChild(hint);

  const cols = document.createElement('div');
  cols.className = 'match-columns';

  const leftCol  = document.createElement('div');
  leftCol.className = 'match-left-col';
  const rightCol = document.createElement('div');
  rightCol.className = 'match-right-col';

  // Left items
  q.pairs.forEach((pair, li) => {
    const item = document.createElement('div');
    item.className   = 'match-left-item';
    item.textContent = pair.left;
    item.dataset.li  = li;
    item.addEventListener('click', () => {
      if (state.submitted) return;
      if (item.classList.contains('matched')) return;
      leftCol.querySelectorAll('.match-left-item').forEach(i => i.classList.remove('active-left'));
      item.classList.add('active-left');
      state.activeLeft = li;
    });
    leftCol.appendChild(item);
  });

  // Right items
  rightItems.forEach((rItem, ri) => {
    const item = document.createElement('div');
    item.className   = 'match-right-item';
    item.textContent = rItem.text;
    item.dataset.ri  = ri;
    item.addEventListener('click', () => {
      if (state.submitted) return;
      if (item.classList.contains('matched')) return;
      if (state.activeLeft === null) return;

      const li = state.activeLeft;
      state.matchUserPairs[li] = ri; // left index -> right item index in shuffled array

      // Mark as matched
      leftCol.querySelectorAll('.match-left-item').forEach(i => i.classList.remove('active-left'));
      leftCol.querySelector(`[data-li="${li}"]`).classList.add('matched');
      item.classList.add('matched');
      state.activeLeft = null;

      state.answers[state.current] = { type: 'match', chosen: { ...state.matchUserPairs } };

      // Enable next when all matched
      el.nextBtn.disabled = Object.keys(state.matchUserPairs).length < q.pairs.length;

      // Show matched pairs summary
      updateMatchSummary(q, leftCol, rightCol, rightItems);
    });
    rightCol.appendChild(item);
  });

  cols.appendChild(leftCol);
  cols.appendChild(rightCol);
  el.matchArea.appendChild(cols);

  // Pairs summary area
  const summary = document.createElement('div');
  summary.id        = 'match-summary';
  summary.className = 'match-pairs-display';
  el.matchArea.appendChild(summary);
}

function updateMatchSummary(q, leftCol, rightCol, rightItems) {
  const summary = document.getElementById('match-summary');
  if (!summary) return;
  summary.innerHTML = '';
  Object.entries(state.matchUserPairs).forEach(([li, ri]) => {
    const row = document.createElement('div');
    row.className = 'match-pair-row';
    row.innerHTML = `
      <span class="pair-left">${q.pairs[li].left}</span>
      <span class="pair-arrow">→</span>
      <span class="pair-right">${rightItems[ri].text}</span>
    `;
    summary.appendChild(row);
  });
}

// ===== RESTORE SAVED ANSWER =====
function restoreAnswer(q, saved) {
  state.submitted = true;
  el.nextBtn.disabled = false;
  showFeedbackForSaved(q, saved);

  if (saved.type === 'single') {
    const btns = el.optionsGrid.querySelectorAll('.option-btn');
    btns.forEach(b => b.disabled = true);
    btns[saved.chosen].classList.add(saved.chosen === q.answer ? 'correct' : 'wrong');
    if (saved.chosen !== q.answer) btns[q.answer].classList.add('correct');
  }
  if (saved.type === 'multi') {
    applyMultiColors(q, saved.chosen);
  }
  if (saved.type === 'yesno') {
    applyYesNoColors(q, saved.chosen);
  }
  if (saved.type === 'match') {
    applyMatchColors(q, saved.chosen);
  }
}

// ===== SUBMIT (Next button before moving) =====
function submitCurrent() {
  const q    = questions[state.current];
  const saved = state.answers[state.current];
  if (!saved) return;

  state.submitted = true;

  // Disable inputs
  el.optionsGrid.querySelectorAll('button').forEach(b => b.disabled = true);
  el.multiGrid.querySelectorAll('button').forEach(b => b.disabled = true);
  el.matchArea.querySelectorAll('.match-left-item, .match-right-item').forEach(b => {
    b.style.pointerEvents = 'none';
  });

  // Score & color
  let isCorrect = false;
  if (saved.type === 'single') {
    isCorrect = saved.chosen === q.answer;
    const btns = el.optionsGrid.querySelectorAll('.option-btn');
    btns[saved.chosen].classList.add(isCorrect ? 'correct' : 'wrong');
    if (!isCorrect) btns[q.answer].classList.add('correct');
  }
  if (saved.type === 'multi') {
    const chosen  = new Set(saved.chosen);
    const correct = new Set(q.answers);
    isCorrect = chosen.size === correct.size && [...chosen].every(i => correct.has(i));
    applyMultiColors(q, saved.chosen);
  }
  if (saved.type === 'yesno') {
    isCorrect = q.rows.every((row, ri) => saved.chosen[ri] === row.answer);
    applyYesNoColors(q, saved.chosen);
  }
  if (saved.type === 'match') {
    const rightItems = state._matchRightOrder;
    isCorrect = q.pairs.every((pair, li) => {
      const ri = saved.chosen[li];
      return ri !== undefined && rightItems[ri].pairIdx === li;
    });
    applyMatchColors(q, saved.chosen);
  }

  if (isCorrect) state.correct++;
  else           state.wrong++;

  // Save result
  state.answers[state.current].isCorrect = isCorrect;

  // Show feedback
  showFeedbackBox(q, saved, isCorrect);
}

// ===== COLOR HELPERS =====
function applyMultiColors(q, chosen) {
  const chosenSet  = new Set(chosen);
  const correctSet = new Set(q.answers);
  el.multiGrid.querySelectorAll('.multi-btn').forEach(btn => {
    btn.disabled = true;
    const i = parseInt(btn.dataset.idx);
    if (isNaN(i)) return;
    if (correctSet.has(i) && chosenSet.has(i))  btn.classList.add('correct');
    else if (!correctSet.has(i) && chosenSet.has(i)) btn.classList.add('wrong');
    else if (correctSet.has(i) && !chosenSet.has(i)) btn.classList.add('missed');
  });
}

function applyYesNoColors(q, chosen) {
  const table = el.optionsGrid.querySelector('.yesno-table');
  if (!table) return;
  table.querySelectorAll('.yesno-btn').forEach(btn => {
    btn.disabled = true;
    const ri  = parseInt(btn.dataset.row);
    const val = btn.dataset.val === 'yes';
    const userAns = chosen[ri];
    if (userAns === undefined) return;
    const correctAns = q.rows[ri].answer;
    if (val === userAns) {
      btn.classList.add(userAns === correctAns ? 'correct-mark' : 'wrong-mark');
    }
  });
}

function applyMatchColors(q, chosen) {
  const rightItems = state._matchRightOrder;
  if (!rightItems) return;
  const leftItems  = el.matchArea.querySelectorAll('.match-left-item');
  const rightEls   = el.matchArea.querySelectorAll('.match-right-item');

  q.pairs.forEach((pair, li) => {
    const ri = chosen[li];
    if (ri === undefined) return;
    const isCorrect = rightItems[ri].pairIdx === li;
    leftItems[li].classList.add(isCorrect ? 'correct-match' : 'wrong-match');
    rightEls[ri].classList.add(isCorrect ? 'correct-match' : 'wrong-match');
  });

  // Update summary colors
  const summary = document.getElementById('match-summary');
  if (summary) {
    const rows = summary.querySelectorAll('.match-pair-row');
    let idx = 0;
    Object.entries(chosen).forEach(([li, ri]) => {
      const isCorrect = rightItems[ri].pairIdx === parseInt(li);
      if (rows[idx]) rows[idx].classList.add(isCorrect ? 'pair-correct' : 'pair-wrong');
      idx++;
    });
  }
}

// ===== FEEDBACK BOX =====
function showFeedbackBox(q, saved, isCorrect) {
  el.feedbackBox.style.display = 'block';

  if (isCorrect) {
    el.feedbackBox.className = 'feedback-box fb-correct';
    el.feedbackBox.innerHTML = '<span class="fb-icon">✅</span> Correct!';
    return;
  }

  // Build "correct answer" text
  let correctText = '';
  if (saved.type === 'single') {
    correctText = `Correct answer: <strong>${q.options[q.answer]}</strong>`;
  }
  if (saved.type === 'multi') {
    correctText = `Correct answers: <strong>${q.answers.map(i => q.options[i]).join(', ')}</strong>`;
  }
  if (saved.type === 'yesno') {
    const wrong = q.rows.filter((row, ri) => saved.chosen[ri] !== row.answer);
    correctText = wrong.map(row => `"${row.text}" → <strong>${row.answer ? 'Yes' : 'No'}</strong>`).join('<br>');
  }
  if (saved.type === 'match') {
    const rightItems = state._matchRightOrder;
    const wrongPairs = q.pairs.filter((pair, li) => {
      const ri = saved.chosen[li];
      return ri === undefined || rightItems[ri].pairIdx !== li;
    });
    correctText = wrongPairs.map(p => `<strong>${p.left}</strong> → ${p.right}`).join('<br>');
  }

  el.feedbackBox.className = 'feedback-box fb-wrong';
  el.feedbackBox.innerHTML = `<span class="fb-icon">❌</span> Incorrect.<br>${correctText}`;
}

function showFeedbackForSaved(q, saved) {
  if (saved.isCorrect === undefined) return;
  showFeedbackBox(q, saved, saved.isCorrect);
}

// ===== NAVIGATION =====
el.nextBtn.addEventListener('click', () => {
  if (!state.submitted) {
    submitCurrent();
    // After submitting, change button to "Continue"
    if (state.current < questions.length - 1) {
      el.nextBtn.textContent = 'Continue →';
      el.nextBtn.disabled    = false;
      el.nextBtn.onclick     = goNext;
    } else {
      el.nextBtn.textContent = 'See Results ✓';
      el.nextBtn.disabled    = false;
      el.nextBtn.onclick     = showResults;
    }
  }
});

function goNext() {
  el.nextBtn.onclick = null;
  state.current++;
  if (state.current >= questions.length) {
    showResults();
  } else {
    loadQuestion();
  }
}

el.prevBtn.addEventListener('click', () => {
  if (state.current > 0) {
    el.nextBtn.onclick = null;
    state.current--;
    loadQuestion();
  }
});

// ===== RESULTS =====
function showResults() {
  el.progressFill.style.width = '100%';
  showScreen('result');

  const total = questions.length;
  const pct   = state.correct / total;

  let emoji, title, subtitle;
  if (pct === 1)       { emoji = '🏆'; title = 'Perfect!';     subtitle = 'All answers correct!'; }
  else if (pct >= 0.8) { emoji = '🎉'; title = 'Excellent!';   subtitle = 'Great job!'; }
  else if (pct >= 0.6) { emoji = '👍'; title = 'Good!';        subtitle = 'Keep it up!'; }
  else if (pct >= 0.4) { emoji = '📚'; title = 'Average';      subtitle = 'More practice needed.'; }
  else                 { emoji = '💪'; title = 'Keep Trying!'; subtitle = 'Review and try again!'; }

  el.resultEmoji.textContent    = emoji;
  el.resultTitle.textContent    = title;
  el.resultSubtitle.textContent = subtitle;
  el.finalScore.textContent     = state.correct;
  el.correctCount.textContent   = state.correct;
  el.wrongCount.textContent     = state.wrong;

  let grade;
  if (pct === 1)       grade = 'A+';
  else if (pct >= 0.9) grade = 'A';
  else if (pct >= 0.8) grade = 'B+';
  else if (pct >= 0.7) grade = 'B';
  else if (pct >= 0.6) grade = 'C+';
  else if (pct >= 0.5) grade = 'C';
  else if (pct >= 0.4) grade = 'D';
  else                 grade = 'F';
  el.gradeBadge.textContent = `Grade: ${grade}`;

  const circumference = 314;
  setTimeout(() => {
    el.scoreArc.style.strokeDashoffset = circumference - pct * circumference;
  }, 300);

  const svg = el.scoreArc.closest('svg');
  if (!svg.querySelector('defs')) {
    svg.insertAdjacentHTML('afterbegin', `
      <defs>
        <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#7c3aed"/>
          <stop offset="100%" stop-color="#06b6d4"/>
        </linearGradient>
      </defs>
    `);
    el.scoreArc.setAttribute('stroke', 'url(#scoreGrad)');
  }
}

// ===== REVIEW =====
function showReview() {
  el.reviewList.innerHTML = '';

  questions.forEach((q, i) => {
    const saved  = state.answers[i];
    if (!saved) return;
    const status = saved.isCorrect ? 'correct' : 'wrong';
    const icon   = saved.isCorrect ? '✅' : '❌';

    let answerHTML = '';
    if (saved.type === 'single') {
      answerHTML = `<div><span class="label">Your answer:</span><span class="${saved.isCorrect ? 'ans-correct' : 'ans-wrong'}">${q.options[saved.chosen]}</span></div>`;
      if (!saved.isCorrect) answerHTML += `<div><span class="label">Correct answer:</span><span class="ans-correct">${q.options[q.answer]}</span></div>`;
    }
    if (saved.type === 'multi') {
      const chosenText  = saved.chosen.map(ci => q.options[ci]).join(', ');
      const correctText = q.answers.map(ci => q.options[ci]).join(', ');
      answerHTML = `<div><span class="label">Your answers:</span><span class="${saved.isCorrect ? 'ans-correct' : 'ans-wrong'}">${chosenText}</span></div>`;
      if (!saved.isCorrect) answerHTML += `<div><span class="label">Correct answers:</span><span class="ans-correct">${correctText}</span></div>`;
    }
    if (saved.type === 'yesno') {
      answerHTML = q.rows.map((row, ri) => {
        const ua = saved.chosen[ri];
        const ok = ua === row.answer;
        return `<div><span class="label">${row.text}:</span><span class="${ok ? 'ans-correct' : 'ans-wrong'}">${ua ? 'Yes' : 'No'}</span>${!ok ? ` <span class="ans-correct">(correct: ${row.answer ? 'Yes' : 'No'})</span>` : ''}</div>`;
      }).join('');
    }
    if (saved.type === 'match') {
      answerHTML = q.pairs.map((pair, li) => {
        const ri = saved.chosen[li];
        const rightItems = state._matchRightOrder || [];
        const userRight  = ri !== undefined ? rightItems[ri]?.text : '—';
        const ok         = ri !== undefined && rightItems[ri]?.pairIdx === li;
        return `<div><span class="label">${pair.left} →</span><span class="${ok ? 'ans-correct' : 'ans-wrong'}">${userRight}</span>${!ok ? ` <span class="ans-correct">(correct: ${pair.right})</span>` : ''}</div>`;
      }).join('');
    }

    const item = document.createElement('div');
    item.className = `review-item ${status}`;
    item.innerHTML = `
      <div class="review-q">${icon} ${i + 1}. ${q.question}</div>
      <div class="review-answers">${answerHTML}</div>
    `;
    el.reviewList.appendChild(item);
  });

  showScreen('review');
}

// ===== EVENT LISTENERS =====
el.startBtn.addEventListener('click', startQuiz);
el.restartBtn.addEventListener('click', startQuiz);
el.reviewBtn.addEventListener('click', showReview);
el.backBtn.addEventListener('click', () => showScreen('result'));
