import { QuestionItem } from "@/types/platform";

export const ELEVEN_PLUS_QUESTIONS: QuestionItem[] = [
  // --------------------------------------------------------------------------
  // 11P-M1: Number Sequences & Reverse Percentages
  // --------------------------------------------------------------------------
  {
    id: "q-11p-num-1",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-11p-num",
    subtopicName: "Second-Difference Number Sequences",
    tier: "FOUNDATION",
    targetGrade: 5,
    difficulty: 2,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO1",
    questionType: "NUMERIC",
    stemMarkdown:
      "Find the next number in this sequence:\n\n$$3,\\; 7,\\; 13,\\; 21,\\; 31,\\; \\text{?}$$",
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [],
      finalAccuracyMarks: 2,
      finalMarkCode: "A1",
      acceptedFinalAnswers: ["43"],
      misconceptions: [
        {
          wrongAnswer: "41",
          tag: "CONSTANT_DIFFERENCE_TRAP",
          diagnosticFeedback: "Look at the differences: +4, +6, +8, +10 — the jump increases by 2 each time, so add 12 to 31.",
        },
      ],
    },
    workedSolutionMarkdown:
      "1. Differences between terms: $+4, +6, +8, +10$.\n2. Next difference is $+12$.\n3. $31 + 12 = 43$.",
    commonMistakeHint: "Write the difference beneath each gap to spot +4, +6, +8, +10.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified 11+ sequence 31 + 12 = 43"],
    },
    version: 1,
  },
  {
    id: "q-11p-num-2",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-11p-num",
    subtopicName: "Reverse Percentage Discount",
    tier: "FOUNDATION",
    targetGrade: 5,
    difficulty: 3,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO1",
    questionType: "MULTI_STEP",
    stemMarkdown:
      "In a sale with **20% off**, a jacket costs **£56**.\n\nWhat was the original price of the jacket before the discount?",
    answerPrefix: "£",
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [
        {
          id: "step-10pct",
          stepNumber: 1,
          promptLabel: "Step 1: Find 10% of the original price (since £56 is 80%)",
          markCode: "M1",
          marks: 1,
          acceptedAnswers: ["7"],
          explanation: "£56 is 80% of the original price, so 10% = 56 ÷ 8 = £7.",
        },
      ],
      finalAccuracyMarks: 1,
      finalMarkCode: "A1",
      acceptedFinalAnswers: ["70", "£70"],
      misconceptions: [
        {
          wrongAnswer: "67.2",
          tag: "ADDED_20_PCT_OF_SALE_PRICE",
          diagnosticFeedback: "You added 20% of £56 (£11.20). Instead, £56 = 80% of the original, so divide by 8 to find 10% (£7), then ×10.",
        },
      ],
    },
    workedSolutionMarkdown:
      "1. A 20% discount leaves $80\\% = £56$.\n2. $10\\% = £56 \\div 8 = £7$.\n3. $100\\% = £7 \\times 10 = £70$.",
    commonMistakeHint: "£56 represents 80% of the original price, not 100%.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified reverse percentage 56 / 0.8 = 70"],
    },
    version: 1,
  },

  // --------------------------------------------------------------------------
  // 11P-M2: Ratio & Word Problems
  // --------------------------------------------------------------------------
  {
    id: "q-11p-ratio-1",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-11p-ratio",
    subtopicName: "Ratio Difference Sharing",
    tier: "FOUNDATION",
    targetGrade: 6,
    difficulty: 3,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO2",
    questionType: "MULTI_STEP",
    stemMarkdown:
      "Maya and Leo share prize money in the ratio **$5 : 3$**. Maya receives **£16 more** than Leo.\n\nWhat was the **total** prize money shared?",
    answerPrefix: "£",
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [
        {
          id: "step-part",
          stepNumber: 1,
          promptLabel: "Step 1: Find the value of 1 ratio part",
          markCode: "M1",
          marks: 1,
          acceptedAnswers: ["8"],
          explanation: "5 - 3 = 2 parts difference = £16, so 1 part = £8.",
        },
      ],
      finalAccuracyMarks: 1,
      finalMarkCode: "A1",
      acceptedFinalAnswers: ["64", "£64"],
      misconceptions: [],
    },
    workedSolutionMarkdown:
      "1. Difference in parts: $5 - 3 = 2\\text{ parts} = £16 \\implies 1\\text{ part} = £8$.\n2. Total parts: $5 + 3 = 8\\text{ parts}$.\n3. Total prize: $8 \\times £8 = £64$.",
    commonMistakeHint: "Equate the difference in parts (5 - 3 = 2) to £16.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified 11+ ratio difference 8 * 8 = 64"],
    },
    version: 1,
  },
  {
    id: "q-11p-ratio-2",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-11p-ratio",
    subtopicName: "Speed & Time Word Problem",
    tier: "FOUNDATION",
    targetGrade: 5,
    difficulty: 2,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO2",
    questionType: "NUMERIC",
    stemMarkdown:
      "A cyclist rides at a steady speed of **$18\\text{ km/h}$** for **$40\\text{ minutes}$**.\n\nHow many kilometres does she travel?",
    answerUnit: "km",
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [],
      finalAccuracyMarks: 2,
      finalMarkCode: "A1",
      acceptedFinalAnswers: ["12"],
      misconceptions: [
        {
          wrongAnswer: "720",
          tag: "MINUTES_NOT_CONVERTED_TO_HOURS",
          diagnosticFeedback: "40 minutes is 2/3 of an hour (not 40 hours!). Multiply 18 × (2/3) = 12 km.",
        },
      ],
    },
    workedSolutionMarkdown:
      "1. Convert 40 minutes to hours: $\\frac{40}{60} = \\frac{2}{3}\\text{ hour}$.\n2. Distance $= 18 \\times \\frac{2}{3} = 12\\text{ km}$.",
    commonMistakeHint: "Convert minutes into a fraction of 60 before multiplying by km/h.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified speed-time 18 * 2/3 = 12 km"],
    },
    version: 1,
  },

  // --------------------------------------------------------------------------
  // 11P-M3: Geometry & Measure
  // --------------------------------------------------------------------------
  {
    id: "q-11p-geom-1",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-11p-geom",
    subtopicName: "Angles in a Triangle",
    tier: "FOUNDATION",
    targetGrade: 5,
    difficulty: 2,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO1",
    questionType: "NUMERIC",
    stemMarkdown:
      "A triangle has two interior angles measuring **$48^\\circ$** and **$67^\\circ$**.\n\nFind the size of the third angle in degrees.",
    answerUnit: "°",
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [],
      finalAccuracyMarks: 2,
      finalMarkCode: "A1",
      acceptedFinalAnswers: ["65"],
      misconceptions: [],
    },
    workedSolutionMarkdown:
      "1. $48^\\circ + 67^\\circ = 115^\\circ$.\n2. $180^\\circ - 115^\\circ = 65^\\circ$.",
    commonMistakeHint: "Angles inside a triangle always sum to 180°.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified triangle angle 180 - 115 = 65"],
    },
    version: 1,
  },
  {
    id: "q-11p-geom-2",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-11p-geom",
    subtopicName: "Perimeter to Area Deduction",
    tier: "FOUNDATION",
    targetGrade: 6,
    difficulty: 3,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO2",
    questionType: "MULTI_STEP",
    stemMarkdown:
      "A rectangle has a perimeter of **$34\\text{ cm}$** and a length of **$11\\text{ cm}$**.\n\nCalculate the **area** of the rectangle in $\\text{cm}^2$.",
    answerUnit: "cm²",
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [
        {
          id: "step-width",
          stepNumber: 1,
          promptLabel: "Step 1: Find the width of the rectangle in cm",
          markCode: "M1",
          marks: 1,
          acceptedAnswers: ["6"],
          explanation: "Half-perimeter = 34 ÷ 2 = 17 cm, so width = 17 - 11 = 6 cm.",
        },
      ],
      finalAccuracyMarks: 1,
      finalMarkCode: "A1",
      acceptedFinalAnswers: ["66"],
      misconceptions: [
        {
          wrongAnswer: "253",
          tag: "FORGOT_TO_HALVE_PERIMETER",
          diagnosticFeedback: "34 cm includes two lengths (22 cm) and two widths (12 cm). Width = 6 cm, so Area = 11 × 6 = 66 cm².",
        },
      ],
    },
    workedSolutionMarkdown:
      "1. $2(\\text{length} + \\text{width}) = 34 \\implies \\text{length} + \\text{width} = 17\\text{ cm}$.\n2. $\\text{width} = 17 - 11 = 6\\text{ cm}$.\n3. $\\text{Area} = 11 \\times 6 = 66\\text{ cm}^2$.",
    commonMistakeHint: "Halve the perimeter first to get length + width.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified rectangle area 11 * 6 = 66"],
    },
    version: 1,
  },

  // --------------------------------------------------------------------------
  // 11P-VR1: Verbal Reasoning (Vocabulary)
  // --------------------------------------------------------------------------
  {
    id: "q-11p-vr-1",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-11p-vr1",
    subtopicName: "Synonyms (Closest Meaning)",
    tier: "FOUNDATION",
    targetGrade: 6,
    difficulty: 2,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO1",
    questionType: "MULTIPLE_CHOICE",
    stemMarkdown:
      "Select the word or phrase **closest in meaning** to **METICULOUS**:",
    options: [
      "A) Careless and rushed",
      "B) Thorough and careful with every detail",
      "C) Loud and energetic",
      "D) Unwilling to cooperate",
    ],
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [],
      finalAccuracyMarks: 2,
      finalMarkCode: "A1",
      acceptedFinalAnswers: [
        "B) Thorough and careful with every detail",
        "B",
      ],
      misconceptions: [],
    },
    workedSolutionMarkdown:
      "**Synonym Precision:** *Meticulous* describes someone who shows extreme attention to small details.",
    commonMistakeHint: "Eliminate opposites ('careless') and unrelated personality traits first.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified 11+ synonym"],
    },
    version: 1,
  },
  {
    id: "q-11p-vr-2",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-11p-vr1",
    subtopicName: "Antonyms (Opposite Meaning)",
    tier: "FOUNDATION",
    targetGrade: 6,
    difficulty: 2,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO1",
    questionType: "MULTIPLE_CHOICE",
    stemMarkdown:
      "Select the word **opposite in meaning** (antonym) to **ABUNDANT**:",
    options: [
      "A) Plentiful",
      "B) Generous",
      "C) Scarce",
      "D) Heavy",
    ],
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [],
      finalAccuracyMarks: 2,
      finalMarkCode: "A1",
      acceptedFinalAnswers: ["C) Scarce", "C"],
      misconceptions: [
        {
          wrongAnswer: "A) Plentiful",
          tag: "VR_SYNONYM_INSTEAD_OF_ANTONYM",
          diagnosticFeedback: "Careful! 'Plentiful' is a synonym for 'abundant'. The question asks for the **opposite** ('Scarce').",
        },
      ],
    },
    workedSolutionMarkdown:
      "**Antonym Check:** *Abundant* means existing in large quantities; its opposite is *scarce* (rare or insufficient).",
    commonMistakeHint: "Always check whether the prompt asks for CLOSEST or OPPOSITE meaning.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified 11+ antonym"],
    },
    version: 1,
  },

  // --------------------------------------------------------------------------
  // 11P-VR2: Verbal Reasoning (Codes & Hidden Words)
  // --------------------------------------------------------------------------
  {
    id: "q-11p-vr-3",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-11p-vr2",
    subtopicName: "Alphabet Shift Ciphers",
    tier: "FOUNDATION",
    targetGrade: 6,
    difficulty: 3,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO2",
    questionType: "MULTIPLE_CHOICE",
    stemMarkdown:
      "In a secret code, **STAR** is written as **TUBS** (each letter shifts forward by +1 in the alphabet).\n\nUsing the same rule, how is **MOON** written?",
    options: ["A) LNNM", "B) NPPO", "C) NPPN", "D) MOOP"],
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [],
      finalAccuracyMarks: 2,
      finalMarkCode: "A1",
      acceptedFinalAnswers: ["B) NPPO", "B"],
      misconceptions: [],
    },
    workedSolutionMarkdown:
      "**Cipher Rule (+1):** M→N, O→P, O→P, N→O, giving **NPPO**.",
    commonMistakeHint: "Check the last letter (N + 1 = O) to rule out look-alike options.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified 11+ letter cipher"],
    },
    version: 1,
  },
  {
    id: "q-11p-vr-4",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-11p-vr2",
    subtopicName: "Hidden Four-Letter Words",
    tier: "FOUNDATION",
    targetGrade: 5,
    difficulty: 2,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO1",
    questionType: "MULTIPLE_CHOICE",
    stemMarkdown:
      "Find the **four-letter word** hidden across the boundary of two consecutive words in this sentence:\n\n*'The **car parked** outside the school gate.'*",
    options: ["A) PARK", "B) CARP", "C) ARKE", "D) OUTS"],
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [],
      finalAccuracyMarks: 2,
      finalMarkCode: "A1",
      acceptedFinalAnswers: ["B) CARP", "B"],
      misconceptions: [
        {
          wrongAnswer: "A) PARK",
          tag: "VR_DID_NOT_SPAN_GAP",
          diagnosticFeedback: "'PARK' sits inside a single word ('parked'). A hidden-word clue must bridge the space between two consecutive words ('car' + 'p' -> CARP).",
        },
      ],
    },
    workedSolutionMarkdown:
      "**Word Boundary:** Taking **car** + the first letter **p** of **parked** forms **CARP**.",
    commonMistakeHint: "The four letters must span the space between two neighbouring words.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified 11+ hidden word"],
    },
    version: 1,
  },

  // --------------------------------------------------------------------------
  // 11P-NVR: Non-Verbal & Spatial Reasoning
  // --------------------------------------------------------------------------
  {
    id: "q-11p-nvr-1",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-11p-nvr",
    subtopicName: "Shape & Shading Sequences",
    tier: "FOUNDATION",
    targetGrade: 6,
    difficulty: 2,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO2",
    questionType: "MULTIPLE_CHOICE",
    stemMarkdown:
      "A pattern sequence shows:\n1. A **shaded triangle** (3 sides)\n2. An **unshaded square** (4 sides)\n3. A **shaded pentagon** (5 sides)\n\nWhich figure comes **4th** in the sequence?",
    options: [
      "A) A shaded hexagon (6 sides)",
      "B) An unshaded pentagon (5 sides)",
      "C) An unshaded hexagon (6 sides)",
      "D) A shaded heptagon (7 sides)",
    ],
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [],
      finalAccuracyMarks: 2,
      finalMarkCode: "A1",
      acceptedFinalAnswers: ["C) An unshaded hexagon (6 sides)", "C"],
      misconceptions: [],
    },
    workedSolutionMarkdown:
      "**Dual Rule:** Sides increase by +1 each step (3, 4, 5 → **6 sides = hexagon**), while shading alternates (shaded, unshaded, shaded → **unshaded**).",
    commonMistakeHint: "Track side count and shading as two separate rules.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified 11+ NVR dual-rule sequence"],
    },
    version: 1,
  },
  {
    id: "q-11p-nvr-2",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-11p-nvr",
    subtopicName: "3D Cube Net Spatial Logic",
    tier: "FOUNDATION",
    targetGrade: 6,
    difficulty: 3,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO2",
    questionType: "MULTIPLE_CHOICE",
    stemMarkdown:
      "A flat cube net has four squares in a straight horizontal row labelled **A – B – C – D** from left to right, with square **E** attached above B and square **F** attached below B.\n\nWhen folded into a 3D cube, which face is **directly opposite Face A**?",
    options: ["A) Face B", "B) Face C", "C) Face D", "D) Face E"],
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [],
      finalAccuracyMarks: 2,
      finalMarkCode: "A1",
      acceptedFinalAnswers: ["B) Face C", "B"],
      misconceptions: [
        {
          wrongAnswer: "C) Face D",
          tag: "CUBE_NET_WRAP_ERROR",
          diagnosticFeedback: "In a 4-in-a-row strip (A-B-C-D), A wraps round to touch D along an edge! Opposite faces skip exactly one square: A is opposite C.",
        },
      ],
    },
    workedSolutionMarkdown:
      "**Cube Net Rule:** Along any straight strip of squares, opposite faces are separated by exactly one square. Thus **A** is opposite **C**, **B** is opposite **D**, and **E** is opposite **F**.",
    commonMistakeHint: "Opposite faces on a straight strip always skip one square between them.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified 11+ cube net spatial logic"],
    },
    version: 1,
  },
];
