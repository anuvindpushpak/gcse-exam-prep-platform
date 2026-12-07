import { QuestionItem } from "@/types/platform";

export const EDEXCEL_HIGHER_QUESTIONS: QuestionItem[] = [
  // N2: Fractional & Negative Indices / Surds
  {
    id: "q-h-num-1",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-higher-num",
    subtopicName: "Fractional & Negative Indices",
    tier: "HIGHER",
    targetGrade: 7,
    difficulty: 3,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO1",
    questionType: "MULTI_STEP",
    stemMarkdown: "Evaluate $27^{-\\frac{2}{3}}$ as a simplified fraction.",
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      acceptedFinalAnswers: ["1/9"],
      requireSimplifiedFraction: true,
      workingSteps: [
        {
          id: "q-h-num-1-s1",
          stepNumber: 1,
          promptLabel: "Step 1: Evaluate 27^(2/3) (cube root of 27, then square)",
          markCode: "M1",
          marks: 1,
          acceptedAnswers: ["9"],
          explanation: "Cube root of 27 is 3, and 3² = 9.",
        },
      ],
      finalAccuracyMarks: 1,
      finalMarkCode: "A1",
      misconceptions: [
        {
          wrongAnswer: "-9",
          tag: "CONFUSED_NEGATIVE_INDEX_WITH_NEGATIVE_SIGN",
          diagnosticFeedback:
            "A negative power means reciprocal (1 / 9), not a negative number (-9).",
        },
      ],
    },
    workedSolutionMarkdown:
      "1. **Cube root & square (M1):** $27^{2/3} = (\\sqrt[3]{27})^2 = 3^2 = 9$\n2. **Reciprocal (A1):** $27^{-2/3} = \\frac{1}{9}$",
    commonMistakeHint:
      "Remember a negative index takes the reciprocal: a^(-n) = 1 / a^n.",
    lifecycleStatus: "PUBLISHED",
    version: 1,
  },
  {
    id: "q-h-num-2",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-higher-num",
    subtopicName: "Upper & Lower Bounds",
    tier: "HIGHER",
    targetGrade: 8,
    difficulty: 4,
    calculatorPolicy: "CALCULATOR_ALLOWED",
    assessmentObjective: "AO2",
    questionType: "MULTI_STEP",
    stemMarkdown:
      "A rectangle has length $L = 12\\text{ cm}$ and width $W = 5\\text{ cm}$, each measured to the nearest centimetre. Work out the **upper bound** for the area of the rectangle.",
    answerUnit: "cm²",
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      acceptedFinalAnswers: ["68.75"],
      workingSteps: [
        {
          id: "q-h-num-2-s1",
          stepNumber: 1,
          promptLabel: "Step 1: Write the upper bound of length L",
          markCode: "M1",
          marks: 1,
          acceptedAnswers: ["12.5"],
          explanation: "12 cm to the nearest cm has upper bound 12.5 cm.",
        },
      ],
      finalAccuracyMarks: 1,
      finalMarkCode: "A1",
      misconceptions: [
        {
          wrongAnswer: "60",
          tag: "USED_ROUNDED_VALUES_INSTEAD_OF_BOUNDS",
          diagnosticFeedback:
            "Use the upper bounds (12.5 × 5.5 = 68.75) rather than 12 × 5.",
        },
      ],
    },
    workedSolutionMarkdown:
      "1. **Upper bounds (M1):** $L_{\\text{UB}} = 12.5$, $W_{\\text{UB}} = 5.5$\n2. **Area UB (A1):** $12.5 \\times 5.5 = 68.75\\text{ cm}^2$",
    commonMistakeHint:
      "For nearest 1 cm, add and subtract 0.5 cm to find the bounds.",
    lifecycleStatus: "PUBLISHED",
    version: 1,
  },

  // A2: Quadratics & Simultaneous Equations
  {
    id: "q-h-alg-1",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-higher-alg",
    subtopicName: "Factorising & Solving Quadratics",
    tier: "HIGHER",
    targetGrade: 7,
    difficulty: 3,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO1",
    questionType: "MULTI_STEP",
    stemMarkdown:
      "Solve $x^2 - 7x + 12 = 0$. Give the **larger** root as your final answer.",
    answerPrefix: "x =",
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      acceptedFinalAnswers: ["4"],
      workingSteps: [
        {
          id: "q-h-alg-1-s1",
          stepNumber: 1,
          promptLabel: "Step 1: Factorise x² - 7x + 12",
          markCode: "M1",
          marks: 1,
          acceptedAnswers: ["(x-3)(x-4)", "(x-4)(x-3)"],
          explanation: "Numbers that multiply to +12 and add to -7 are -3 and -4.",
        },
      ],
      finalAccuracyMarks: 1,
      finalMarkCode: "A1",
      misconceptions: [
        {
          wrongAnswer: "-4",
          tag: "FORGOT_TO_FLIP_SIGN_FROM_BRACKET",
          diagnosticFeedback:
            "If (x - 4) = 0, then x = +4 (not -4).",
        },
      ],
    },
    workedSolutionMarkdown:
      "1. **Factorise (M1):** $(x - 3)(x - 4) = 0$\n2. **Roots (A1):** $x = 3$ or $x = 4$, so larger root is $4$.",
    commonMistakeHint:
      "Set each factor equal to zero to find the roots.",
    lifecycleStatus: "PUBLISHED",
    version: 1,
  },
  {
    id: "q-h-alg-2",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-higher-alg",
    subtopicName: "Simultaneous Equations",
    tier: "HIGHER",
    targetGrade: 7,
    difficulty: 4,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO1",
    questionType: "MULTI_STEP",
    stemMarkdown:
      "Solve the simultaneous equations:\n$2x + y = 11$\n$x - y = 1$\nFind the value of $x$.",
    answerPrefix: "x =",
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      acceptedFinalAnswers: ["4"],
      workingSteps: [
        {
          id: "q-h-alg-2-s1",
          stepNumber: 1,
          promptLabel: "Step 1: Add the two equations to eliminate y (write 3x = 12)",
          markCode: "M1",
          marks: 1,
          acceptedAnswers: ["3x=12", "3x = 12"],
          explanation: "(2x + y) + (x - y) = 11 + 1 gives 3x = 12.",
        },
      ],
      finalAccuracyMarks: 1,
      finalMarkCode: "A1",
      misconceptions: [
        {
          wrongAnswer: "3",
          tag: "GAVE_Y_INSTEAD_OF_X",
          diagnosticFeedback:
            "3 is the value of y. The question asks for x = 4.",
        },
      ],
    },
    workedSolutionMarkdown:
      "1. **Eliminate y (M1):** Adding gives $3x = 12$\n2. **Solve (A1):** $x = 4$",
    commonMistakeHint:
      "Because the y terms have opposite signs (+y and -y), add the equations.",
    lifecycleStatus: "PUBLISHED",
    version: 1,
  },

  // R2: Direct & Inverse Proportion & Compound Growth
  {
    id: "q-h-rat-1",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-higher-ratio",
    subtopicName: "Direct Proportion to x²",
    tier: "HIGHER",
    targetGrade: 8,
    difficulty: 4,
    calculatorPolicy: "CALCULATOR_ALLOWED",
    assessmentObjective: "AO2",
    questionType: "MULTI_STEP",
    stemMarkdown:
      "$y$ is directly proportional to $x^2$. When $x = 3$, $y = 45$. Work out the value of $y$ when $x = 4$.",
    answerPrefix: "y =",
    totalMarks: 3,
    markScheme: {
      totalMarks: 3,
      acceptedFinalAnswers: ["80"],
      workingSteps: [
        {
          id: "q-h-rat-1-s1",
          stepNumber: 1,
          promptLabel: "Step 1: Find the constant of proportionality k (y = kx²)",
          markCode: "M1",
          marks: 1,
          acceptedAnswers: ["5", "k=5"],
          explanation: "45 = k × 3² → 45 = 9k → k = 5.",
        },
        {
          id: "q-h-rat-1-s2",
          stepNumber: 2,
          promptLabel: "Step 2: Substitute x = 4 into y = 5x²",
          markCode: "M1",
          marks: 1,
          acceptedAnswers: ["5*16", "5*4^2", "80"],
          explanation: "y = 5 × 4² = 5 × 16.",
        },
      ],
      finalAccuracyMarks: 1,
      finalMarkCode: "A1",
      misconceptions: [
        {
          wrongAnswer: "60",
          tag: "TREATED_AS_LINEAR_PROPORTION",
          diagnosticFeedback:
            "y is proportional to x², not x. Square x before multiplying by k.",
        },
      ],
    },
    workedSolutionMarkdown:
      "1. **Find k (M1):** $45 = k(3^2) \\Rightarrow k = 5$\n2. **Substitute x = 4 (M1 A1):** $y = 5 \\times 16 = 80$",
    commonMistakeHint: "Write y = kx² first, find k, then substitute x = 4.",
    lifecycleStatus: "PUBLISHED",
    version: 1,
  },
  {
    id: "q-h-rat-2",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-higher-ratio",
    subtopicName: "Compound Depreciation",
    tier: "HIGHER",
    targetGrade: 7,
    difficulty: 3,
    calculatorPolicy: "CALCULATOR_ALLOWED",
    assessmentObjective: "AO2",
    questionType: "MULTI_STEP",
    stemMarkdown:
      "A car costs $\\text{£}10\\,000$ and depreciates in value by $10\\%$ per year. Work out its value after $2$ years.",
    answerUnit: "£",
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      acceptedFinalAnswers: ["8100"],
      workingSteps: [
        {
          id: "q-h-rat-2-s1",
          stepNumber: 1,
          promptLabel: "Step 1: Write the annual depreciation multiplier",
          markCode: "M1",
          marks: 1,
          acceptedAnswers: ["0.9", "0.90"],
          explanation: "100% - 10% = 90% = 0.9.",
        },
      ],
      finalAccuracyMarks: 1,
      finalMarkCode: "A1",
      misconceptions: [
        {
          wrongAnswer: "8000",
          tag: "USED_SIMPLE_INSTEAD_OF_COMPOUND",
          diagnosticFeedback:
            "Depreciation is compound: 10,000 × 0.9² = £8,100 (not 10,000 - 20%).",
        },
      ],
    },
    workedSolutionMarkdown:
      "1. **Multiplier (M1):** $0.9$\n2. **Value (A1):** $10\\,000 \\times 0.9^2 = \\text{£}8\\,100$",
    commonMistakeHint: "Multiply by 0.9² for 2 years of 10% depreciation.",
    lifecycleStatus: "PUBLISHED",
    version: 1,
  },

  // G2: Trigonometry & Vectors
  {
    id: "q-h-geom-1",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-higher-geom",
    subtopicName: "Right-Angled Trigonometry (SOHCAHTOA)",
    tier: "HIGHER",
    targetGrade: 7,
    difficulty: 3,
    calculatorPolicy: "CALCULATOR_ALLOWED",
    assessmentObjective: "AO1",
    questionType: "MULTI_STEP",
    stemMarkdown:
      "In a right-angled triangle, the hypotenuse is $10\\text{ cm}$ and an angle is $30^{\\circ}$. Work out the length of the side **opposite** the $30^{\\circ}$ angle.",
    answerUnit: "cm",
    diagram: {
      type: "RIGHT_TRIANGLE",
      title: "Right-Angled Triangle",
      baseLabel: "adjacent",
      heightLabel: "x cm",
      hypotenuseLabel: "10 cm",
      angleLabel: "30°",
      notToScale: true,
    },
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      acceptedFinalAnswers: ["5"],
      workingSteps: [
        {
          id: "q-h-geom-1-s1",
          stepNumber: 1,
          promptLabel: "Step 1: State sin(30°) as a decimal or fraction",
          markCode: "M1",
          marks: 1,
          acceptedAnswers: ["0.5", "1/2"],
          explanation: "sin(30°) = 0.5.",
        },
      ],
      finalAccuracyMarks: 1,
      finalMarkCode: "A1",
      misconceptions: [
        {
          wrongAnswer: "8.66",
          tag: "USED_COS_INSTEAD_OF_SIN",
          diagnosticFeedback:
            "Opposite and Hypotenuse uses sin (SOH), not cos (CAH).",
        },
      ],
    },
    workedSolutionMarkdown:
      "1. **Sine ratio (M1):** $\\sin(30^{\\circ}) = \\frac{x}{10} = 0.5$\n2. **Solve (A1):** $x = 10 \\times 0.5 = 5\\text{ cm}$",
    commonMistakeHint: "SOH: Opposite = Hypotenuse × sin(θ).",
    lifecycleStatus: "PUBLISHED",
    version: 1,
  },
  {
    id: "q-h-geom-2",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-higher-geom",
    subtopicName: "Exact Trigonometric Values",
    tier: "HIGHER",
    targetGrade: 7,
    difficulty: 3,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO1",
    questionType: "NUMERIC",
    stemMarkdown: "Write down the exact value of $\\cos(60^{\\circ})$.",
    totalMarks: 1,
    markScheme: {
      totalMarks: 1,
      acceptedFinalAnswers: ["0.5", "1/2"],
      workingSteps: [],
      finalAccuracyMarks: 1,
      finalMarkCode: "B1",
      misconceptions: [],
    },
    workedSolutionMarkdown: "$\\cos(60^{\\circ}) = \\frac{1}{2} = 0.5$.",
    commonMistakeHint: "cos(60°) equals sin(30°) = 1/2.",
    lifecycleStatus: "PUBLISHED",
    version: 1,
  },

  // P2: Conditional Probability & Venn
  {
    id: "q-h-prob-1",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-higher-prob",
    subtopicName: "Probability Without Replacement",
    tier: "HIGHER",
    targetGrade: 7,
    difficulty: 4,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO2",
    questionType: "MULTI_STEP",
    stemMarkdown:
      "A bag contains $3$ red counters and $2$ blue counters. Two counters are taken at random **without replacement**. Work out the probability that **both counters are red**.",
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      acceptedFinalAnswers: ["3/10", "0.3"],
      workingSteps: [
        {
          id: "q-h-prob-1-s1",
          stepNumber: 1,
          promptLabel:
            "Step 1: Write the probability the second counter is red given the first was red",
          markCode: "M1",
          marks: 1,
          acceptedAnswers: ["2/4", "1/2", "0.5"],
          explanation:
            "After taking 1 red counter, 2 red out of 4 total remain: 2/4.",
        },
      ],
      finalAccuracyMarks: 1,
      finalMarkCode: "A1",
      misconceptions: [
        {
          wrongAnswer: "9/25",
          tag: "FORGOT_WITHOUT_REPLACEMENT",
          diagnosticFeedback:
            "Without replacement, the second denominator drops to 4: (3/5) × (2/4) = 6/20 = 3/10.",
        },
      ],
    },
    workedSolutionMarkdown:
      "1. **Second draw (M1):** $\\frac{2}{4}$\n2. **Combined probability (A1):** $\\frac{3}{5} \\times \\frac{2}{4} = \\frac{6}{20} = \\frac{3}{10}$",
    commonMistakeHint:
      "Reduce both numerator and denominator by 1 on the second draw.",
    lifecycleStatus: "PUBLISHED",
    version: 1,
  },
  {
    id: "q-h-prob-2",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-higher-prob",
    subtopicName: "Venn Diagram Set Probability",
    tier: "HIGHER",
    targetGrade: 6,
    difficulty: 3,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO1",
    questionType: "NUMERIC",
    stemMarkdown:
      "From the Venn diagram of $40$ students, $14$ study French only, $6$ study both French and Spanish, $12$ study Spanish only, and $8$ study neither. Find $P(F \\cup S)$ as a simplified fraction.",
    diagram: {
      type: "VENN_DIAGRAM",
      title: "Language Study (40 Students)",
      universalTotal: 40,
      setALabel: "French (F)",
      setBLabel: "Spanish (S)",
      onlyA: 14,
      bothAB: 6,
      onlyB: 12,
      outsideAB: 8,
    },
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      acceptedFinalAnswers: ["4/5", "0.8"],
      workingSteps: [
        {
          id: "q-h-prob-2-s1",
          stepNumber: 1,
          promptLabel: "Step 1: Count students in F ∪ S (14 + 6 + 12)",
          markCode: "M1",
          marks: 1,
          acceptedAnswers: ["32"],
          explanation: "14 + 6 + 12 = 32 students study at least one language.",
        },
      ],
      finalAccuracyMarks: 1,
      finalMarkCode: "A1",
      misconceptions: [],
    },
    workedSolutionMarkdown:
      "1. **Union count (M1):** $14 + 6 + 12 = 32$\n2. **Probability (A1):** $\\frac{32}{40} = \\frac{4}{5}$",
    commonMistakeHint: "F ∪ S includes everyone inside either circle.",
    lifecycleStatus: "PUBLISHED",
    version: 1,
  },

  // S2: Histograms & Frequency Density
  {
    id: "q-h-stat-1",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-higher-stat",
    subtopicName: "Frequency Density in Histograms",
    tier: "HIGHER",
    targetGrade: 7,
    difficulty: 3,
    calculatorPolicy: "CALCULATOR_ALLOWED",
    assessmentObjective: "AO1",
    questionType: "MULTI_STEP",
    stemMarkdown:
      "In a histogram, the class interval $20 \\le t < 35$ has a frequency of $45$. Work out the **frequency density** for this bar.",
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      acceptedFinalAnswers: ["3"],
      workingSteps: [
        {
          id: "q-h-stat-1-s1",
          stepNumber: 1,
          promptLabel: "Step 1: Find the class width (35 - 20)",
          markCode: "M1",
          marks: 1,
          acceptedAnswers: ["15"],
          explanation: "Class width = 35 - 20 = 15.",
        },
      ],
      finalAccuracyMarks: 1,
      finalMarkCode: "A1",
      misconceptions: [
        {
          wrongAnswer: "675",
          tag: "MULTIPLIED_INSTEAD_OF_DIVIDED",
          diagnosticFeedback:
            "Frequency Density = Frequency ÷ Class Width = 45 ÷ 15 = 3.",
        },
      ],
    },
    workedSolutionMarkdown:
      "1. **Class width (M1):** $35 - 20 = 15$\n2. **Frequency Density (A1):** $45 \\div 15 = 3$",
    commonMistakeHint: "Frequency Density = Frequency ÷ Class Width.",
    lifecycleStatus: "PUBLISHED",
    version: 1,
  },
  {
    id: "q-h-stat-2",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-higher-stat",
    subtopicName: "Interquartile Range",
    tier: "HIGHER",
    targetGrade: 6,
    difficulty: 2,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO1",
    questionType: "NUMERIC",
    stemMarkdown:
      "A cumulative frequency graph shows a Lower Quartile ($Q_1$) of $18$ and an Upper Quartile ($Q_3$) of $44$. Work out the **interquartile range**.",
    totalMarks: 1,
    markScheme: {
      totalMarks: 1,
      acceptedFinalAnswers: ["26"],
      workingSteps: [],
      finalAccuracyMarks: 1,
      finalMarkCode: "B1",
      misconceptions: [],
    },
    workedSolutionMarkdown: "$\\text{IQR} = Q_3 - Q_1 = 44 - 18 = 26$.",
    commonMistakeHint: "IQR = Upper Quartile − Lower Quartile.",
    lifecycleStatus: "PUBLISHED",
    version: 1,
  },
];
