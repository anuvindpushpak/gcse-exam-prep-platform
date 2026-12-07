import { LearningResource } from "@/types/platform";

export const EDEXCEL_HIGHER_LEARNING_RESOURCES: LearningResource[] = [
  {
    id: "lr-higher-num",
    topicId: "topic-higher-num",
    summaryMarkdown:
      "Higher Tier Number focuses on manipulating **fractional and negative indices**, simplifying **surds** ($\\sqrt{a \\times b} = \\sqrt{a}\\sqrt{b}$), and propagating **upper and lower bounds** through division and multiplication.",
    keyRules: [
      "Negative power means reciprocal: a^(-n) = 1 / a^n.",
      "Fractional power a^(m/n) = (n-th root of a)^m.",
      "To maximise a fraction A / B, use Upper Bound(A) ÷ Lower Bound(B).",
    ],
    formulae: [
      { label: "Fractional Index", expression: "a^{m/n} = (\\sqrt[n]{a})^m" },
      { label: "Negative Index", expression: "a^{-n} = \\frac{1}{a^n}" },
    ],
    workedExamples: [
      {
        title: "Evaluating a Negative Fractional Index",
        questionText: "Evaluate 27^(-2/3).",
        calculatorPolicy: "NON_CALCULATOR",
        marks: 2,
        steps: [
          {
            markCode: "M1",
            working: "(³√27)² = 3² = 9",
            explanation: "Apply the denominator (cube root) first, then square.",
          },
          {
            markCode: "A1",
            working: "1 / 9",
            explanation: "Apply the negative power to take the reciprocal.",
          },
        ],
        finalAnswer: "1/9",
      },
    ],
    commonMistakes: [
      {
        trap: "Writing a negative sign instead of a reciprocal for a^(-n)",
        correction: "27^(-2/3) is +1/9, never -9.",
      },
    ],
  },
  {
    id: "lr-higher-alg",
    topicId: "topic-higher-alg",
    summaryMarkdown:
      "Higher Algebra carries 30% of the paper. Master **quadratic factorisation**, the **quadratic formula**, **completing the square**, and solving **simultaneous equations** cleanly without sign errors.",
    keyRules: [
      "Always set a quadratic equal to 0 before factorising or using the formula.",
      "When eliminating in simultaneous equations: Same Signs Subtract, Opposite Signs Add.",
      "Flip the sign when solving (x - a) = 0 → x = +a.",
    ],
    formulae: [
      {
        label: "Quadratic Formula",
        expression: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
      },
      {
        label: "Difference of Two Squares",
        expression: "a^2 - b^2 = (a - b)(a + b)",
      },
    ],
    workedExamples: [
      {
        title: "Solving a Monic Quadratic",
        questionText: "Solve x² - 7x + 12 = 0.",
        calculatorPolicy: "NON_CALCULATOR",
        marks: 2,
        steps: [
          {
            markCode: "M1",
            working: "(x - 3)(x - 4) = 0",
            explanation: "Find two numbers multiplying to +12 and adding to -7.",
          },
          {
            markCode: "A1",
            working: "x = 3 or x = 4",
            explanation: "Solve each bracket equal to zero.",
          },
        ],
        finalAnswer: "x = 3 or x = 4",
      },
    ],
    commonMistakes: [
      {
        trap: "Forgetting ± when taking a square root in completing the square",
        correction: "Always include both positive and negative roots.",
      },
    ],
  },
  {
    id: "lr-higher-ratio",
    topicId: "topic-higher-ratio",
    summaryMarkdown:
      "Higher Proportion connects algebra to rates of change: **direct proportion** ($y = kx^2$), **inverse proportion** ($y = k/x$), and **compound growth or depreciation** over $n$ years.",
    keyRules: [
      "Replace '∝' with '= k ×' immediately and use the given pair to find k.",
      "For compound depreciation of r%, use multiplier (1 - r/100)^n.",
    ],
    formulae: [
      { label: "Direct Square Proportion", expression: "y = kx^2" },
      { label: "Inverse Proportion", expression: "y = \\frac{k}{x}" },
    ],
    workedExamples: [
      {
        title: "Direct Proportion to x²",
        questionText: "y ∝ x². When x = 3, y = 45. Find y when x = 4.",
        calculatorPolicy: "CALCULATOR_ALLOWED",
        marks: 3,
        steps: [
          {
            markCode: "M1",
            working: "45 = k(3²) → k = 5",
            explanation: "Substitute initial pair to find k.",
          },
          {
            markCode: "M1 A1",
            working: "y = 5 × 4² = 80",
            explanation: "Substitute x = 4 into y = 5x².",
          },
        ],
        finalAnswer: "80",
      },
    ],
    commonMistakes: [
      {
        trap: "Treating y ∝ x² as linear proportion",
        correction: "Always square x before multiplying by k.",
      },
    ],
  },
  {
    id: "lr-higher-geom",
    topicId: "topic-higher-geom",
    summaryMarkdown:
      "Higher Geometry & Trigonometry combines **SOHCAHTOA**, **exact trig values** for Paper 1H, the **Sine & Cosine Rules** for non-right triangles, **Circle Theorems**, and **Vectors**.",
    keyRules: [
      "Memorise exact values: sin(30°) = cos(60°) = 0.5.",
      "Parallel vectors are scalar multiples of each other.",
    ],
    formulae: [
      { label: "Sine Rule", expression: "\\frac{a}{\\sin A} = \\frac{b}{\\sin B}" },
      { label: "Cosine Rule", expression: "a^2 = b^2 + c^2 - 2bc\\cos A" },
    ],
    workedExamples: [
      {
        title: "Finding Opposite Side with sin(30°)",
        questionText: "Hypotenuse = 10 cm, angle = 30°. Find opposite.",
        calculatorPolicy: "CALCULATOR_ALLOWED",
        marks: 2,
        steps: [
          {
            markCode: "M1",
            working: "sin(30°) = 0.5",
            explanation: "Use SOH: sin(θ) = Opposite / Hypotenuse.",
          },
          {
            markCode: "A1",
            working: "10 × 0.5 = 5 cm",
            explanation: "Multiply hypotenuse by sin(30°).",
          },
        ],
        finalAnswer: "5 cm",
      },
    ],
    commonMistakes: [
      {
        trap: "Calculator set to Radians instead of Degrees",
        correction: "Always ensure your calculator shows 'D' or 'DEG'.",
      },
    ],
  },
  {
    id: "lr-higher-prob",
    topicId: "topic-higher-prob",
    summaryMarkdown:
      "Higher Probability focuses on **conditional events without replacement** and reading probabilities cleanly from **Venn diagrams** and set notation ($F \\cup S$, $F \\cap S$).",
    keyRules: [
      "Without replacement: reduce both the matching numerator and total denominator by 1 on the second draw.",
      "A ∪ B means 'in A, in B, or in both'.",
    ],
    formulae: [
      { label: "AND Rule (Conditional)", expression: "P(A \\cap B) = P(A) \\times P(B|A)" },
    ],
    workedExamples: [
      {
        title: "Two Red Counters Without Replacement",
        questionText: "3 red, 2 blue. Two taken without replacement. Find P(both red).",
        calculatorPolicy: "NON_CALCULATOR",
        marks: 2,
        steps: [
          {
            markCode: "M1",
            working: "(3/5) × (2/4)",
            explanation: "Second red probability drops to 2/4.",
          },
          {
            markCode: "A1",
            working: "6/20 = 3/10",
            explanation: "Multiply and simplify.",
          },
        ],
        finalAnswer: "3/10",
      },
    ],
    commonMistakes: [
      {
        trap: "Keeping the denominator at 5 on the second draw",
        correction: "Always decrease the total count by 1 when 'without replacement'.",
      },
    ],
  },
  {
    id: "lr-higher-stat",
    topicId: "topic-higher-stat",
    summaryMarkdown:
      "Higher Statistics uses **Frequency Density** for unequal-width histograms, and **Cumulative Frequency** curves to compare medians and **Interquartile Ranges (IQR)**.",
    keyRules: [
      "Frequency Density = Frequency ÷ Class Width.",
      "Area of a histogram bar equals the Frequency.",
      "IQR = Upper Quartile (75%) − Lower Quartile (25%).",
    ],
    formulae: [
      { label: "Frequency Density", expression: "\\text{FD} = \\frac{\\text{Frequency}}{\\text{Class Width}}" },
      { label: "Interquartile Range", expression: "\\text{IQR} = Q_3 - Q_1" },
    ],
    workedExamples: [
      {
        title: "Calculating Frequency Density",
        questionText: "Interval 20 ≤ t < 35 has frequency 45. Find frequency density.",
        calculatorPolicy: "CALCULATOR_ALLOWED",
        marks: 2,
        steps: [
          {
            markCode: "M1",
            working: "Class width = 35 - 20 = 15",
            explanation: "Find the width of the interval.",
          },
          {
            markCode: "A1",
            working: "45 ÷ 15 = 3",
            explanation: "Divide frequency by class width.",
          },
        ],
        finalAnswer: "3",
      },
    ],
    commonMistakes: [
      {
        trap: "Plotting frequency instead of frequency density on histograms",
        correction: "Always divide frequency by class width first.",
      },
    ],
  },
];
