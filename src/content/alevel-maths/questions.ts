import { QuestionItem } from "@/types/platform";

export const ALEVEL_MATHS_QUESTIONS: QuestionItem[] = [
  // --------------------------------------------------------------------------
  // AL1: Pure Algebra & Exponentials
  // --------------------------------------------------------------------------
  {
    id: "q-al-pure1-1",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-al-pure1",
    subtopicName: "Quadratic Discriminant",
    tier: "HIGHER",
    targetGrade: 8,
    difficulty: 3,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO1",
    questionType: "MULTI_STEP",
    stemMarkdown:
      "The quadratic equation $x^2 + kx + 16 = 0$ has **equal (repeated) roots**, where $k > 0$.\n\nFind the value of $k$.",
    answerPrefix: "k =",
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [
        {
          id: "step-disc",
          stepNumber: 1,
          promptLabel: "Step 1: Substitute into the discriminant b² - 4ac = 0 (find k²)",
          markCode: "M1",
          marks: 1,
          acceptedAnswers: ["64", "k^2=64"],
          explanation: "For equal roots, b² - 4ac = 0, so k² - 4(1)(16) = 0, giving k² = 64.",
        },
      ],
      finalAccuracyMarks: 1,
      finalMarkCode: "A1",
      acceptedFinalAnswers: ["8", "k=8"],
      misconceptions: [
        {
          wrongAnswer: "4",
          tag: "DISCRIMINANT_FORGOT_4AC",
          diagnosticFeedback: "Remember the discriminant is b² - 4ac, not b² - ac.",
        },
      ],
    },
    workedSolutionMarkdown:
      "1. Equal roots occur when $b^2 - 4ac = 0$.\n2. $k^2 - 4(1)(16) = 0 \\implies k^2 = 64$.\n3. Since $k > 0$, $k = 8$.",
    commonMistakeHint: "Set b² - 4ac = 0 for repeated roots and remember the factor of 4.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified discriminant equal-roots check"],
    },
    version: 1,
  },
  {
    id: "q-al-pure1-2",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-al-pure1",
    subtopicName: "Factor Theorem",
    tier: "HIGHER",
    targetGrade: 8,
    difficulty: 3,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO1",
    questionType: "MULTI_STEP",
    stemMarkdown:
      "Given that $(x - 2)$ is a factor of $f(x) = x^3 - 3x^2 + kx + 6$, find the value of $k$.",
    answerPrefix: "k =",
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [
        {
          id: "step-sub2",
          stepNumber: 1,
          promptLabel: "Step 1: Evaluate 2³ - 3(2)² + 6 (before adding 2k)",
          markCode: "M1",
          marks: 1,
          acceptedAnswers: ["2", "8-12+6"],
          explanation: "f(2) = 8 - 12 + 2k + 6 = 2 + 2k = 0.",
        },
      ],
      finalAccuracyMarks: 1,
      finalMarkCode: "A1",
      acceptedFinalAnswers: ["-1", "k=-1"],
      misconceptions: [
        {
          wrongAnswer: "1",
          tag: "FACTOR_SIGN_ERROR",
          diagnosticFeedback: "2 + 2k = 0 solves to 2k = -2, so k = -1 (watch the negative sign).",
        },
      ],
    },
    workedSolutionMarkdown:
      "1. By the Factor Theorem, $f(2) = 0$.\n2. $2^3 - 3(2)^2 + 2k + 6 = 8 - 12 + 2k + 6 = 0$.\n3. $2 + 2k = 0 \\implies k = -1$.",
    commonMistakeHint: "For factor (x - a), substitute x = +a and set f(a) = 0.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified Factor Theorem check"],
    },
    version: 1,
  },

  // --------------------------------------------------------------------------
  // AL2: Pure Calculus
  // --------------------------------------------------------------------------
  {
    id: "q-al-calc-1",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-al-calc",
    subtopicName: "Definite Integration",
    tier: "HIGHER",
    targetGrade: 8,
    difficulty: 3,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO1",
    questionType: "MULTI_STEP",
    stemMarkdown:
      "Evaluate the definite integral:\n\n$$\\int_{1}^{3} (3x^2 + 4x)\\,dx$$",
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [
        {
          id: "step-upper",
          stepNumber: 1,
          promptLabel: "Step 1: Evaluate the antiderivative at the upper limit x = 3",
          markCode: "M1",
          marks: 1,
          acceptedAnswers: ["45", "27+18"],
          explanation: "Antiderivative is x³ + 2x². At x = 3: 27 + 18 = 45.",
        },
      ],
      finalAccuracyMarks: 1,
      finalMarkCode: "A1",
      acceptedFinalAnswers: ["42"],
      misconceptions: [
        {
          wrongAnswer: "45",
          tag: "INTEGRAL_FORGOT_LOWER_LIMIT",
          diagnosticFeedback: "45 is F(3). Remember to subtract the lower limit F(1) = 1 + 2 = 3.",
        },
      ],
    },
    workedSolutionMarkdown:
      "1. Integrate term-by-term: $[x^3 + 2x^2]_1^3$.\n2. Upper limit: $3^3 + 2(3)^2 = 27 + 18 = 45$.\n3. Lower limit: $1^3 + 2(1)^2 = 3$.\n4. Definite integral: $45 - 3 = 42$.",
    commonMistakeHint: "Always subtract F(lower limit) from F(upper limit).",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified definite integral 45 - 3 = 42"],
    },
    version: 1,
  },
  {
    id: "q-al-calc-2",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-al-calc",
    subtopicName: "Stationary Points",
    tier: "HIGHER",
    targetGrade: 8,
    difficulty: 3,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO1",
    questionType: "MULTI_STEP",
    stemMarkdown:
      "Find the $x$-coordinate of the stationary point of the curve $y = x^2 - 6x + 11$.",
    answerPrefix: "x =",
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [
        {
          id: "step-deriv",
          stepNumber: 1,
          promptLabel: "Step 1: Find the derivative dy/dx",
          markCode: "M1",
          marks: 1,
          acceptedAnswers: ["2x-6"],
          explanation: "Differentiating x² - 6x + 11 gives dy/dx = 2x - 6.",
        },
      ],
      finalAccuracyMarks: 1,
      finalMarkCode: "A1",
      acceptedFinalAnswers: ["3", "x=3"],
      misconceptions: [],
    },
    workedSolutionMarkdown:
      "1. $\\frac{dy}{dx} = 2x - 6$.\n2. At a stationary point, $\\frac{dy}{dx} = 0 \\implies 2x - 6 = 0 \\implies x = 3$.",
    commonMistakeHint: "Set the first derivative dy/dx equal to 0.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified stationary point derivative check"],
    },
    version: 1,
  },

  // --------------------------------------------------------------------------
  // AL3: Pure Trigonometry & Radians
  // --------------------------------------------------------------------------
  {
    id: "q-al-trig-1",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-al-trig",
    subtopicName: "Sector Area in Radians",
    tier: "HIGHER",
    targetGrade: 8,
    difficulty: 2,
    calculatorPolicy: "CALCULATOR_ALLOWED",
    assessmentObjective: "AO1",
    questionType: "MULTI_STEP",
    stemMarkdown:
      "A circular sector has radius $8\\text{ cm}$ and subtends an angle of $0.75\\text{ radians}$ at the centre.\n\nCalculate the area of the sector in $\\text{cm}^2$.",
    answerUnit: "cm²",
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [
        {
          id: "step-r2",
          stepNumber: 1,
          promptLabel: "Step 1: Compute ½r²",
          markCode: "M1",
          marks: 1,
          acceptedAnswers: ["32", "0.5*64"],
          explanation: "A = ½r²θ, where ½ × 8² = 32.",
        },
      ],
      finalAccuracyMarks: 1,
      finalMarkCode: "A1",
      acceptedFinalAnswers: ["24"],
      misconceptions: [
        {
          wrongAnswer: "6",
          tag: "ARC_LENGTH_INSTEAD_OF_AREA",
          diagnosticFeedback: "6 cm is the arc length (rθ = 8 × 0.75). For sector area, use ½r²θ.",
        },
      ],
    },
    workedSolutionMarkdown:
      "1. Sector area in radians: $A = \\frac{1}{2} r^2 \\theta$.\n2. $A = 0.5 \\times 8^2 \\times 0.75 = 32 \\times 0.75 = 24\\text{ cm}^2$.",
    commonMistakeHint: "Use A = ½r²θ for area (not l = rθ).",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified sector area 0.5 * 64 * 0.75 = 24"],
    },
    version: 1,
  },
  {
    id: "q-al-trig-2",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-al-trig",
    subtopicName: "Arc Length & Radian Angle",
    tier: "HIGHER",
    targetGrade: 8,
    difficulty: 2,
    calculatorPolicy: "CALCULATOR_ALLOWED",
    assessmentObjective: "AO1",
    questionType: "NUMERIC",
    stemMarkdown:
      "An arc of a circle of radius $6\\text{ cm}$ has length $15\\text{ cm}$.\n\nFind the angle $\\theta$ in radians.",
    answerUnit: "rad",
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [],
      finalAccuracyMarks: 2,
      finalMarkCode: "A1",
      acceptedFinalAnswers: ["2.5", "5/2"],
      misconceptions: [],
    },
    workedSolutionMarkdown:
      "1. Using $l = r\\theta$: $15 = 6\\theta$.\n2. $\\theta = \\frac{15}{6} = 2.5\\text{ radians}$.",
    commonMistakeHint: "Rearrange l = rθ to θ = l / r.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified arc length 15 / 6 = 2.5"],
    },
    version: 1,
  },

  // --------------------------------------------------------------------------
  // AL4: Series & Binomial
  // --------------------------------------------------------------------------
  {
    id: "q-al-pure2-1",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-al-pure2",
    subtopicName: "Geometric Sum to Infinity",
    tier: "HIGHER",
    targetGrade: 8,
    difficulty: 3,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO1",
    questionType: "MULTI_STEP",
    stemMarkdown:
      "A geometric series has first term $a = 18$ and common ratio $r = \\frac{1}{3}$.\n\nFind the sum to infinity $S_\\infty$.",
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [
        {
          id: "step-denom",
          stepNumber: 1,
          promptLabel: "Step 1: Compute 1 - r",
          markCode: "M1",
          marks: 1,
          acceptedAnswers: ["2/3"],
          explanation: "1 - 1/3 = 2/3.",
        },
      ],
      finalAccuracyMarks: 1,
      finalMarkCode: "A1",
      acceptedFinalAnswers: ["27"],
      misconceptions: [
        {
          wrongAnswer: "12",
          tag: "MULTIPLIED_INSTEAD_OF_DIVIDING",
          diagnosticFeedback: "Divide a by (1 - r): 18 ÷ (2/3) = 27, rather than multiplying 18 × 2/3.",
        },
      ],
    },
    workedSolutionMarkdown:
      "1. Since $|r| = \\frac{1}{3} < 1$, $S_\\infty = \\frac{a}{1 - r}$.\n2. $S_\\infty = \\frac{18}{1 - 1/3} = \\frac{18}{2/3} = 27$.",
    commonMistakeHint: "Dividing by 2/3 is multiplying by 3/2.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified geometric sum to infinity = 27"],
    },
    version: 1,
  },
  {
    id: "q-al-pure2-2",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-al-pure2",
    subtopicName: "Arithmetic Series Sum",
    tier: "HIGHER",
    targetGrade: 8,
    difficulty: 3,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO1",
    questionType: "MULTI_STEP",
    stemMarkdown:
      "An arithmetic sequence has first term $a = 5$ and common difference $d = 3$.\n\nCalculate the sum of the first $10$ terms, $S_{10}$.",
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [
        {
          id: "step-bracket",
          stepNumber: 1,
          promptLabel: "Step 1: Compute 2a + (n - 1)d",
          markCode: "M1",
          marks: 1,
          acceptedAnswers: ["37", "10+27"],
          explanation: "2(5) + 9(3) = 10 + 27 = 37.",
        },
      ],
      finalAccuracyMarks: 1,
      finalMarkCode: "A1",
      acceptedFinalAnswers: ["185"],
      misconceptions: [],
    },
    workedSolutionMarkdown:
      "1. $S_n = \\frac{n}{2}[2a + (n - 1)d]$.\n2. $S_{10} = 5[10 + 9(3)] = 5 \\times 37 = 185$.",
    commonMistakeHint: "Use (n - 1)d = 9d for the 10th term inside S_10.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified arithmetic sum S_10 = 185"],
    },
    version: 1,
  },

  // --------------------------------------------------------------------------
  // AL5: Mechanics
  // --------------------------------------------------------------------------
  {
    id: "q-al-mech-1",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-al-mech",
    subtopicName: "SUVAT Displacement",
    tier: "HIGHER",
    targetGrade: 8,
    difficulty: 2,
    calculatorPolicy: "CALCULATOR_ALLOWED",
    assessmentObjective: "AO2",
    questionType: "MULTI_STEP",
    stemMarkdown:
      "A car accelerates uniformly from $u = 6\\text{ m/s}$ at $a = 2\\text{ m/s}^2$ for $t = 5\\text{ s}$.\n\nFind the distance $s$ travelled in metres.",
    answerUnit: "m",
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [
        {
          id: "step-ut",
          stepNumber: 1,
          promptLabel: "Step 1: Compute ut",
          markCode: "M1",
          marks: 1,
          acceptedAnswers: ["30"],
          explanation: "s = ut + ½at², where ut = 6 × 5 = 30.",
        },
      ],
      finalAccuracyMarks: 1,
      finalMarkCode: "A1",
      acceptedFinalAnswers: ["55"],
      misconceptions: [
        {
          wrongAnswer: "80",
          tag: "SUVAT_FORGOT_HALF",
          diagnosticFeedback: "Remember the ½ factor in s = ut + ½at² (½ × 2 × 25 = 25, not 50).",
        },
      ],
    },
    workedSolutionMarkdown:
      "1. $s = ut + \\frac{1}{2}at^2$.\n2. $s = 6(5) + 0.5(2)(5^2) = 30 + 25 = 55\\text{ m}$.",
    commonMistakeHint: "Do not forget the ½ in ½at².",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified SUVAT s = 55 m"],
    },
    version: 1,
  },
  {
    id: "q-al-mech-2",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-al-mech",
    subtopicName: "Newton's Second Law (F = ma)",
    tier: "HIGHER",
    targetGrade: 8,
    difficulty: 3,
    calculatorPolicy: "CALCULATOR_ALLOWED",
    assessmentObjective: "AO2",
    questionType: "MULTI_STEP",
    stemMarkdown:
      "A particle of mass $4\\text{ kg}$ accelerates along a straight horizontal track at $3.5\\text{ m/s}^2$ against a constant resistive force of $6\\text{ N}$.\n\nFind the driving force $F$ in Newtons.",
    answerUnit: "N",
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [
        {
          id: "step-ma",
          stepNumber: 1,
          promptLabel: "Step 1: Compute resultant force ma",
          markCode: "M1",
          marks: 1,
          acceptedAnswers: ["14"],
          explanation: "Resultant force = ma = 4 × 3.5 = 14 N.",
        },
      ],
      finalAccuracyMarks: 1,
      finalMarkCode: "A1",
      acceptedFinalAnswers: ["20"],
      misconceptions: [
        {
          wrongAnswer: "14",
          tag: "FORGOT_RESISTANCE_FORCE",
          diagnosticFeedback: "14 N is the net resultant force. Add the 6 N resistance: F - 6 = 14 -> F = 20 N.",
        },
      ],
    },
    workedSolutionMarkdown:
      "1. Newton's Second Law: $F - 6 = ma = 4 \\times 3.5 = 14$.\n2. $F = 14 + 6 = 20\\text{ N}$.",
    commonMistakeHint: "Driving force minus resistance equals ma.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified Newton II F = 20 N"],
    },
    version: 1,
  },

  // --------------------------------------------------------------------------
  // AL6: Statistics
  // --------------------------------------------------------------------------
  {
    id: "q-al-stats-1",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-al-stats",
    subtopicName: "Normal Distribution Standardisation",
    tier: "HIGHER",
    targetGrade: 9,
    difficulty: 3,
    calculatorPolicy: "CALCULATOR_ALLOWED",
    assessmentObjective: "AO1",
    questionType: "MULTI_STEP",
    stemMarkdown:
      "A random variable $X \\sim N(60, 25)$ has mean $60$ and variance $25$.\n\nFind the standardised $Z$-score corresponding to $X = 72$.",
    answerPrefix: "Z =",
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [
        {
          id: "step-sd",
          stepNumber: 1,
          promptLabel: "Step 1: State the standard deviation σ",
          markCode: "M1",
          marks: 1,
          acceptedAnswers: ["5"],
          explanation: "Variance is 25, so standard deviation σ = √25 = 5.",
        },
      ],
      finalAccuracyMarks: 1,
      finalMarkCode: "A1",
      acceptedFinalAnswers: ["2.4", "12/5"],
      misconceptions: [
        {
          wrongAnswer: "0.48",
          tag: "DIVIDED_BY_VARIANCE",
          diagnosticFeedback: "You divided by the variance 25 instead of the standard deviation σ = √25 = 5.",
        },
      ],
    },
    workedSolutionMarkdown:
      "1. Standard deviation $\\sigma = \\sqrt{25} = 5$.\n2. $Z = \\frac{X - \\mu}{\\sigma} = \\frac{72 - 60}{5} = \\frac{12}{5} = 2.4$.",
    commonMistakeHint: "Always take the square root of the variance to get σ.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified Normal Z-score = 2.4"],
    },
    version: 1,
  },
  {
    id: "q-al-stats-2",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-al-stats",
    subtopicName: "Binomial Expectation",
    tier: "HIGHER",
    targetGrade: 8,
    difficulty: 2,
    calculatorPolicy: "CALCULATOR_ALLOWED",
    assessmentObjective: "AO1",
    questionType: "NUMERIC",
    stemMarkdown:
      "Given $X \\sim B(20, 0.35)$, calculate the expected value $E(X)$.",
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [],
      finalAccuracyMarks: 2,
      finalMarkCode: "A1",
      acceptedFinalAnswers: ["7"],
      misconceptions: [],
    },
    workedSolutionMarkdown:
      "1. For a Binomial distribution $X \\sim B(n, p)$, $E(X) = np$.\n2. $E(X) = 20 \\times 0.35 = 7$.",
    commonMistakeHint: "Use E(X) = np for Binomial distributions.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified Binomial E(X) = 7"],
    },
    version: 1,
  },
];
