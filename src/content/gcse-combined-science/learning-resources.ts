import { LearningResource } from "@/types/platform";

export const GCSE_SCIENCE_LEARNING_RESOURCES: LearningResource[] = [
  {
    id: "lr-sci-bio1",
    topicId: "topic-sci-bio1",
    summaryMarkdown:
      "Cell Biology quantitative marks focus on the **Magnification Triangle** ($I = A \\times M$) and **Osmosis** required practical percentage change in mass.",
    keyRules: [
      "Image Size = Actual Size × Magnification (I = A × M).",
      "Always check units: 1 mm = 1000 µm.",
      "Percentage Change = (Change ÷ Original) × 100.",
    ],
    formulae: [
      { label: "Magnification", expression: "M = \\frac{I}{A}" },
      { label: "Percentage Change", expression: "\\%\\text{ change} = \\frac{\\Delta m}{m_0} \\times 100" },
    ],
    workedExamples: [
      {
        title: "Calculating Actual Cell Size",
        questionText: "Image = 24 mm, Magnification = ×400. Find Actual size.",
        calculatorPolicy: "CALCULATOR_ALLOWED",
        marks: 2,
        steps: [
          { markCode: "M1", working: "24 ÷ 400", explanation: "Rearrange I = A × M to A = I ÷ M." },
          { markCode: "A1", working: "0.06 mm", explanation: "State answer with unit." },
        ],
        finalAnswer: "0.06 mm",
      },
    ],
    commonMistakes: [
      { trap: "Multiplying image size by magnification", correction: "Divide image size by magnification." },
    ],
  },
  {
    id: "lr-sci-bio2",
    topicId: "topic-sci-bio2",
    summaryMarkdown:
      "Bioenergetics & Ecology test **rates of enzyme reactions** and **quadrat population estimates** across habitats.",
    keyRules: [
      "Mean rate = Quantity changed ÷ Time taken.",
      "Estimated population = Mean per m² × Total area.",
    ],
    formulae: [
      { label: "Mean Rate", expression: "\\text{Rate} = \\frac{\\Delta \\text{mass}}{t}" },
    ],
    workedExamples: [
      {
        title: "Quadrat Population Estimate",
        questionText: "Mean 6 daisies/m² in a 250 m² field.",
        calculatorPolicy: "CALCULATOR_ALLOWED",
        marks: 2,
        steps: [
          { markCode: "M1 A1", working: "6 × 250 = 1500", explanation: "Multiply mean density by total area." },
        ],
        finalAnswer: "1500",
      },
    ],
    commonMistakes: [
      { trap: "Dividing by the sample count instead of multiplying by total area", correction: "Multiply mean per 1 m² by total field area." },
    ],
  },
  {
    id: "lr-sci-chem1",
    topicId: "topic-sci-chem1",
    summaryMarkdown:
      "Quantitative Chemistry begins with **Relative Formula Mass ($M_r$)** and converting mass into **moles** ($n = m / M_r$).",
    keyRules: [
      "Add atomic masses (Ar) of every atom shown in the formula, respecting subscripts.",
      "Moles = Mass (g) ÷ Mr.",
    ],
    formulae: [
      { label: "Moles Equation", expression: "n = \\frac{m}{M_r}" },
    ],
    workedExamples: [
      {
        title: "Relative Formula Mass of CaCO₃",
        questionText: "Ca=40, C=12, O=16.",
        calculatorPolicy: "NON_CALCULATOR",
        marks: 2,
        steps: [
          { markCode: "M1", working: "3 × 16 = 48", explanation: "Account for 3 oxygen atoms." },
          { markCode: "A1", working: "40 + 12 + 48 = 100", explanation: "Sum all atomic masses." },
        ],
        finalAnswer: "100",
      },
    ],
    commonMistakes: [
      { trap: "Forgetting to multiply by subscripts like O₃", correction: "Multiply Ar by the subscript for each element." },
    ],
  },
  {
    id: "lr-sci-chem2",
    topicId: "topic-sci-chem2",
    summaryMarkdown:
      "Master **solution concentration** in $\\text{g/dm}^3$ and **mean rate of gas production**.",
    keyRules: [
      "Concentration (g/dm³) = Mass (g) ÷ Volume (dm³).",
      "Convert cm³ to dm³ by dividing by 1000.",
    ],
    formulae: [
      { label: "Concentration", expression: "C = \\frac{m}{V}" },
    ],
    workedExamples: [
      {
        title: "Concentration in g/dm³",
        questionText: "15 g in 0.5 dm³.",
        calculatorPolicy: "CALCULATOR_ALLOWED",
        marks: 2,
        steps: [
          { markCode: "M1 A1", working: "15 ÷ 0.5 = 30 g/dm³", explanation: "Divide mass by volume in dm³." },
        ],
        finalAnswer: "30 g/dm³",
      },
    ],
    commonMistakes: [
      { trap: "Using cm³ directly without converting to dm³", correction: "Always divide cm³ by 1000 first." },
    ],
  },
  {
    id: "lr-sci-phys1",
    topicId: "topic-sci-phys1",
    summaryMarkdown:
      "Physics Energy questions award method marks for **substituting values into $E_k = \\frac{1}{2}mv^2$ and $P = E / t$** before rearranging.",
    keyRules: [
      "Ek = 0.5 × m × v² (only velocity v is squared).",
      "Power (W) = Energy (J) ÷ Time (s).",
    ],
    formulae: [
      { label: "Kinetic Energy", expression: "E_k = \\frac{1}{2}mv^2" },
      { label: "Power", expression: "P = \\frac{E}{t}" },
    ],
    workedExamples: [
      {
        title: "Kinetic Energy Calculation",
        questionText: "m = 80 kg, v = 5 m/s.",
        calculatorPolicy: "CALCULATOR_ALLOWED",
        marks: 2,
        steps: [
          { markCode: "M1", working: "5² = 25", explanation: "Square velocity first." },
          { markCode: "A1", working: "0.5 × 80 × 25 = 1000 J", explanation: "Multiply out." },
        ],
        finalAnswer: "1000 J",
      },
    ],
    commonMistakes: [
      { trap: "Forgetting to square v in Ek = ½mv²", correction: "Always square v before multiplying by 0.5 × m." },
    ],
  },
  {
    id: "lr-sci-phys2",
    topicId: "topic-sci-phys2",
    summaryMarkdown:
      "Forces & Electricity combine **Ohm's Law ($V = IR$)** and **Acceleration ($a = \\Delta v / t$)**.",
    keyRules: [
      "Resistance R = Potential Difference V ÷ Current I.",
      "Acceleration a = (Final velocity v − Initial velocity u) ÷ Time t.",
    ],
    formulae: [
      { label: "Ohm's Law", expression: "V = IR" },
      { label: "Acceleration", expression: "a = \\frac{v - u}{t}" },
    ],
    workedExamples: [
      {
        title: "Resistance from V = IR",
        questionText: "V = 12 V, I = 0.5 A.",
        calculatorPolicy: "CALCULATOR_ALLOWED",
        marks: 2,
        steps: [
          { markCode: "M1 A1", working: "R = 12 ÷ 0.5 = 24 Ω", explanation: "Divide voltage by current." },
        ],
        finalAnswer: "24 Ω",
      },
    ],
    commonMistakes: [
      { trap: "Multiplying V × I when asked for Resistance", correction: "R = V ÷ I, whereas Power P = V × I." },
    ],
  },
];
