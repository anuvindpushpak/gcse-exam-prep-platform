import { LearningResource } from "@/types/platform";

export const ELEVEN_PLUS_LEARNING_RESOURCES: LearningResource[] = [
  {
    id: "lr-11p-num",
    topicId: "topic-11p-num",
    summaryMarkdown:
      "11+ Number questions reward spotting patterns quickly. Always check first differences and second differences in sequences, and convert percentages into simple fractions (10%, 25%, 20%) mentally.",
    keyRules: [
      "Sequence check: test +/− differences first, then ×/÷ ratios, then alternating two-rule sequences.",
      "Fraction of an amount: divide by the denominator first, then multiply by the numerator.",
      "Reverse percentages: if 20% off leaves £48, then £48 is 80% — divide by 8 to find 10% (£6), then ×10 (£60).",
    ],
    formulae: [
      { label: "Fraction of Amount", expression: "(Amount ÷ Denominator) × Numerator" },
    ],
    workedExamples: [
      {
        title: "Reverse Percentage Discount",
        questionText: "After a 25% discount, a coat costs £36. Find the original price.",
        calculatorPolicy: "NON_CALCULATOR",
        marks: 2,
        steps: [
          {
            markCode: "M1",
            working: "£36 = 75% (3/4) of original -> 1/4 = £36 ÷ 3 = £12",
            explanation: "Find 25% (one quarter) first.",
          },
        ],
        finalAnswer: "48",
      },
    ],
    commonMistakes: [
      {
        trap: "Finding 25% of the sale price (£36) and adding it on (£36 + £9 = £45).",
        correction: "The sale price is 75% of the original — divide by 3 to find 25%, then multiply by 4.",
      },
    ],
  },
  {
    id: "lr-11p-ratio",
    topicId: "topic-11p-ratio",
    summaryMarkdown:
      "GL & CEM word problems often disguise simple ratios or simultaneous clues inside stories about ages, coins, or journeys. Turn words into small boxes or bar models.",
    keyRules: [
      "Ratio sharing: add the parts together first, divide the total by the sum of parts to find 1 part.",
      "Difference ratios: if Maya gets 3 parts more than Leo and £15 more, then 3 parts = £15 -> 1 part = £5.",
      "Speed & Time: 30 minutes = 0.5 hours; 15 minutes = 0.25 hours.",
    ],
    formulae: [
      { label: "Speed Triangle", expression: "Distance = Speed × Time" },
    ],
    workedExamples: [
      {
        title: "Ratio Difference Problem",
        questionText: "Sweets are shared between Ava and Ben in ratio 5 : 2. Ava gets 18 more sweets than Ben. How many sweets does Ben get?",
        calculatorPolicy: "NON_CALCULATOR",
        marks: 2,
        steps: [
          {
            markCode: "M1",
            working: "5 - 2 = 3 parts difference -> 18 ÷ 3 = 6 sweets per part",
            explanation: "Equate the part difference to the sweet difference.",
          },
        ],
        finalAnswer: "12",
      },
    ],
    commonMistakes: [
      {
        trap: "Dividing 18 by (5 + 2) = 7 instead of (5 - 2) = 3.",
        correction: "Read carefully whether the given number is the *total* or the *difference*.",
      },
    ],
  },
  {
    id: "lr-11p-geom",
    topicId: "topic-11p-geom",
    summaryMarkdown:
      "11+ Geometry tests perimeter of compound L-shapes, triangle angles, and 2D coordinates without a calculator.",
    keyRules: [
      "Compound L-shape area: split into two rectangles cleanly and label the missing side lengths first.",
      "Angles on a straight line sum to 180°; angles in a triangle sum to 180°; around a point sum to 360°.",
      "Coordinates: 'along the corridor (x), up the stairs (y)'.",
    ],
    formulae: [
      { label: "Triangle Area", expression: "Area = ½ × base × perpendicular height" },
    ],
    workedExamples: [
      {
        title: "Isosceles Triangle Base Angle",
        questionText: "An isosceles triangle has a top angle of 40°. Find each equal base angle.",
        calculatorPolicy: "NON_CALCULATOR",
        marks: 2,
        steps: [
          {
            markCode: "M1",
            working: "180° - 40° = 140° remaining for two equal angles",
            explanation: "Subtract the vertex angle from 180°.",
          },
        ],
        finalAnswer: "70",
      },
    ],
    commonMistakes: [
      {
        trap: "Forgetting to halve base × height for a triangle.",
        correction: "Always divide by 2 at the end of triangle area.",
      },
    ],
  },
  {
    id: "lr-11p-vr1",
    topicId: "topic-11p-vr1",
    summaryMarkdown:
      "CEM & GL Verbal Reasoning vocabulary questions test exact shades of meaning. Check part of speech (noun vs verb vs adjective) before choosing a synonym or antonym.",
    keyRules: [
      "Part-of-Speech Filter: a verb clue ('to hesitate') must match a verb answer ('waver'), not an adjective.",
      "Context Test: put the target word and each option into the exact same short sentence to test tone.",
      "Root & Prefix Clues: 'bene-' (good), 'mal-' (bad), 'sub-' (under), 'trans-' (across).",
    ],
    formulae: [
      { label: "Synonym Check", expression: "Same part of speech + same intensity/register" },
    ],
    workedExamples: [
      {
        title: "Matching Exact Meaning",
        questionText: "Find the closest synonym for 'RELUCTANT': eager, hesitant, furious, generous.",
        calculatorPolicy: "NON_CALCULATOR",
        marks: 2,
        steps: [
          {
            markCode: "VR",
            working: "'Reluctant' means unwilling or slow to act -> matches 'hesitant'.",
            explanation: "Rule out opposites ('eager') and unrelated emotions ('furious').",
          },
        ],
        finalAnswer: "hesitant",
      },
    ],
    commonMistakes: [
      {
        trap: "Picking an antonym by mistake when rushing.",
        correction: "Underline 'CLOSEST MEANING' or 'OPPOSITE MEANING' before reading the options.",
      },
    ],
  },
  {
    id: "lr-11p-vr2",
    topicId: "topic-11p-vr2",
    summaryMarkdown:
      "GL Verbal Reasoning loves letter-shift codes, hidden words across word boundaries, and 'is to' analogies. Always write the alphabet A–Z across the top of your rough paper.",
    keyRules: [
      "Letter Codes: count forwards (+3) and backwards (-2) separately for each letter position.",
      "Hidden Words: slide a 4-letter window across the gap between two consecutive words.",
      "Analogies: state the exact relationship sentence ('A is used to measure B') and test it on the second pair.",
    ],
    formulae: [
      { label: "Alphabet Anchor", expression: "A=1, E=5, J=10, O=15, T=20, Y=25" },
    ],
    workedExamples: [
      {
        title: "Alphabet Shift Cipher",
        questionText: "If CAT is coded as DBV (C+1, A+1, T+2), what is DOG?",
        calculatorPolicy: "NON_CALCULATOR",
        marks: 2,
        steps: [
          {
            markCode: "VR",
            working: "D+1=E, O+1=P, G+2=I -> EPI.",
            explanation: "Apply the exact position-by-position shift.",
          },
        ],
        finalAnswer: "EPI",
      },
    ],
    commonMistakes: [
      {
        trap: "Counting the starting letter as '1' when shifting.",
        correction: "Count hops: A -> B is +1, not A=1.",
      },
    ],
  },
  {
    id: "lr-11p-nvr",
    topicId: "topic-11p-nvr",
    summaryMarkdown:
      "Non-Verbal & Spatial Reasoning rewards breaking every figure into independent rules: outer shape, inner shape, shading, count, and rotation.",
    keyRules: [
      "Track one feature at a time (e.g. number of sides: 3, 4, 5, 6) to eliminate 2–3 options immediately.",
      "Rotation check: pick one corner or arrow and track 90° clockwise vs anticlockwise.",
      "Cube Nets: opposite faces are always separated by one square in a straight line on the net.",
    ],
    formulae: [
      { label: "NVR Checklist", expression: "Shape -> Sides -> Shading -> Rotation -> Position" },
    ],
    workedExamples: [
      {
        title: "Tracking Two Rules Simultaneously",
        questionText: "A sequence shows a triangle (black), square (white), pentagon (black)... What comes next?",
        calculatorPolicy: "NON_CALCULATOR",
        marks: 2,
        steps: [
          {
            markCode: "NVR",
            working: "Sides: 3, 4, 5 -> 6 (hexagon). Shading: black, white, black -> white.",
            explanation: "Combine both rules: a white hexagon.",
          },
        ],
        finalAnswer: "White hexagon",
      },
    ],
    commonMistakes: [
      {
        trap: "Confusing 90° clockwise with 90° anticlockwise.",
        correction: "Trace a real clock face mentally: 12 -> 3 is 90° clockwise.",
      },
    ],
  },
];
