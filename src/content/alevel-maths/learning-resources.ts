import { LearningResource } from "@/types/platform";

export const ALEVEL_MATHS_LEARNING_RESOURCES: LearningResource[] = [
  {
    id: "lr-al-pure1",
    topicId: "topic-al-pure1",
    summaryMarkdown:
      "Pure Algebra underpins every A-Level paper. You must move fluidly between the quadratic discriminant, the Factor Theorem for cubics, and index/logarithm laws.",
    keyRules: [
      "Discriminant: b² - 4ac > 0 gives two distinct real roots; b² - 4ac = 0 gives one repeated root; b² - 4ac < 0 gives no real roots.",
      "Factor Theorem: (x - a) is a factor of f(x) if and only if f(a) = 0.",
      "Logarithm Laws: log(ab) = log(a) + log(b), log(a/b) = log(a) - log(b), and log(a^k) = k log(a).",
    ],
    formulae: [
      { label: "Discriminant", expression: "Δ = b² - 4ac" },
      { label: "Log Change Base", expression: "a^x = b  <=>  x = log_a(b)" },
    ],
    workedExamples: [
      {
        title: "Repeated Root Discriminant Condition",
        questionText:
          "Find the positive value of k for which x² + kx + 9 = 0 has equal roots.",
        calculatorPolicy: "NON_CALCULATOR",
        marks: 2,
        steps: [
          {
            markCode: "M1",
            working: "b² - 4ac = 0  =>  k² - 4(1)(9) = 0  =>  k² = 36",
            explanation: "Set the discriminant equal to zero for equal roots.",
          },
        ],
        finalAnswer: "6",
      },
    ],
    commonMistakes: [
      {
        trap: "Forgetting that 'no real roots' requires strict inequality b² - 4ac < 0 (not ≤ 0).",
        correction: "Check whether the question says 'real roots' (≥ 0), 'distinct' (> 0), or 'no real roots' (< 0).",
      },
    ],
  },
  {
    id: "lr-al-calc",
    topicId: "topic-al-calc",
    summaryMarkdown:
      "Calculus accounts for roughly a third of Pure Mathematics marks. Always rewrite roots and fractions using negative/fractional indices before differentiating or integrating.",
    keyRules: [
      "Power Rule Differentiation: d/dx (ax^n) = a·n·x^(n-1).",
      "Stationary points occur where dy/dx = 0; classify with d²y/dx² (> 0 minimum, < 0 maximum).",
      "Definite Integration: ∫_a^b f(x) dx = F(b) - F(a). Watch signs when areas cross the x-axis.",
    ],
    formulae: [
      { label: "Derivative Power Rule", expression: "d/dx (x^n) = n x^(n-1)" },
      { label: "Integral Power Rule", expression: "∫ x^n dx = x^(n+1)/(n+1) + c  (n ≠ -1)" },
    ],
    workedExamples: [
      {
        title: "Evaluating a Definite Integral",
        questionText: "Evaluate ∫_1^3 (3x² + 2) dx.",
        calculatorPolicy: "NON_CALCULATOR",
        marks: 2,
        steps: [
          {
            markCode: "M1",
            working: "[x³ + 2x]_1^3 = (27 + 6) - (1 + 2)",
            explanation: "Integrate term-by-term and substitute upper minus lower limits.",
          },
        ],
        finalAnswer: "30",
      },
    ],
    commonMistakes: [
      {
        trap: "Differentiating instead of integrating, or forgetting to subtract the lower limit F(a).",
        correction: "Write out [F(x)]_a^b explicitly before substituting numbers.",
      },
    ],
  },
  {
    id: "lr-al-trig",
    topicId: "topic-al-trig",
    summaryMarkdown:
      "Radians are the default angle unit in A-Level Calculus and circular measure. Always check your calculator mode before evaluating trigonometric functions.",
    keyRules: [
      "Arc length: l = rθ (with θ in radians). Sector area: A = ½r²θ.",
      "Pythagorean Identity: sin²θ + cos²θ ≡ 1, and tanθ ≡ sinθ / cosθ.",
      "Small-angle approximations (θ in radians): sinθ ≈ θ, tanθ ≈ θ, cosθ ≈ 1 - θ²/2.",
    ],
    formulae: [
      { label: "Arc Length", expression: "l = rθ" },
      { label: "Sector Area", expression: "A = ½r²θ" },
    ],
    workedExamples: [
      {
        title: "Area of a Circular Sector in Radians",
        questionText: "A sector has radius 6 cm and angle 1.5 radians. Find its area.",
        calculatorPolicy: "CALCULATOR_ALLOWED",
        marks: 2,
        steps: [
          {
            markCode: "M1",
            working: "A = 0.5 × 6² × 1.5 = 18 × 1.5",
            explanation: "Substitute r = 6 and θ = 1.5 into A = ½r²θ.",
          },
        ],
        finalAnswer: "27",
      },
    ],
    commonMistakes: [
      {
        trap: "Using θ in degrees inside l = rθ or A = ½r²θ.",
        correction: "Convert degrees to radians via θ_rad = θ_deg × π/180 first.",
      },
    ],
  },
  {
    id: "lr-al-pure2",
    topicId: "topic-al-pure2",
    summaryMarkdown:
      "Sequences, Series, and the Binomial Expansion appear in almost every Paper 1 and Paper 2. Distinguish arithmetic (constant difference d) from geometric (constant ratio r) immediately.",
    keyRules: [
      "Arithmetic: u_n = a + (n - 1)d and S_n = (n/2)[2a + (n - 1)d].",
      "Geometric: u_n = a r^(n - 1), S_n = a(1 - r^n)/(1 - r), and S_∞ = a / (1 - r) for |r| < 1.",
      "Binomial (a + b)^n: the (r + 1)th term is nCr · a^(n-r) · b^r.",
    ],
    formulae: [
      { label: "Sum to Infinity", expression: "S_∞ = a / (1 - r),  |r| < 1" },
      { label: "Arithmetic Sum", expression: "S_n = (n/2)(2a + (n - 1)d)" },
    ],
    workedExamples: [
      {
        title: "Geometric Sum to Infinity",
        questionText: "Find S_∞ for a geometric series with a = 12 and r = 0.25.",
        calculatorPolicy: "NON_CALCULATOR",
        marks: 2,
        steps: [
          {
            markCode: "M1",
            working: "S_∞ = 12 / (1 - 0.25) = 12 / 0.75",
            explanation: "Since |0.25| < 1, apply S_∞ = a / (1 - r).",
          },
        ],
        finalAnswer: "16",
      },
    ],
    commonMistakes: [
      {
        trap: "Applying S_∞ when |r| ≥ 1 (divergent series).",
        correction: "Always verify |r| < 1 before computing S_∞.",
      },
    ],
  },
  {
    id: "lr-al-mech",
    topicId: "topic-al-mech",
    summaryMarkdown:
      "Mechanics models motion and forces mathematically. Always draw a clear force diagram and define a positive direction before writing F = ma or SUVAT equations.",
    keyRules: [
      "SUVAT (constant acceleration only): v = u + at, s = ut + ½at², v² = u² + 2as, s = ½(u + v)t.",
      "Newton's Second Law: Net Force = m × a in the direction of motion.",
      "Variable acceleration uses calculus: v = ds/dt and a = dv/dt.",
    ],
    formulae: [
      { label: "SUVAT Displacement", expression: "s = ut + ½at²" },
      { label: "Newton II", expression: "F_net = ma" },
    ],
    workedExamples: [
      {
        title: "Constant Acceleration Distance",
        questionText:
          "A car accelerates from u = 4 m/s at a = 2 m/s² for t = 5 s. Find the distance travelled.",
        calculatorPolicy: "CALCULATOR_ALLOWED",
        marks: 2,
        steps: [
          {
            markCode: "M1",
            working: "s = 4(5) + 0.5(2)(5²) = 20 + 25",
            explanation: "Use s = ut + ½at².",
          },
        ],
        finalAnswer: "45",
      },
    ],
    commonMistakes: [
      {
        trap: "Using SUVAT when acceleration is given as a function of time t.",
        correction: "If acceleration varies with t, integrate a(t) to find v(t) and s(t).",
      },
    ],
  },
  {
    id: "lr-al-stats",
    topicId: "topic-al-stats",
    summaryMarkdown:
      "A-Level Statistics centres on Binomial and Normal probability distributions, Z-score standardisation, and formal Hypothesis Testing against a significance level α.",
    keyRules: [
      "Binomial X ~ B(n, p): E(X) = np, Var(X) = np(1 - p), P(X = r) = nCr p^r (1 - p)^(n - r).",
      "Normal X ~ N(μ, σ²): standardise via Z = (X - μ) / σ (note σ is the standard deviation, √variance).",
      "Hypothesis Test: state H₀ and H₁ clearly, compute p-value, and compare p-value against α (reject H₀ if p < α).",
    ],
    formulae: [
      { label: "Binomial Mean", expression: "E(X) = np" },
      { label: "Normal Standardisation", expression: "Z = (X - μ) / σ" },
    ],
    workedExamples: [
      {
        title: "Normal Z-Score Standardisation",
        questionText:
          "Given X ~ N(50, 4²), find the Z-score for X = 58.",
        calculatorPolicy: "NON_CALCULATOR",
        marks: 2,
        steps: [
          {
            markCode: "M1",
            working: "Z = (58 - 50) / 4 = 8 / 4",
            explanation: "Subtract the mean 50 and divide by standard deviation σ = 4.",
          },
        ],
        finalAnswer: "2",
      },
    ],
    commonMistakes: [
      {
        trap: "Dividing by the variance σ² instead of the standard deviation σ in Z = (X - μ)/σ.",
        correction: "Check whether N(μ, σ²) gives variance (e.g. 16) or σ² written as 4².",
      },
    ],
  },
];
