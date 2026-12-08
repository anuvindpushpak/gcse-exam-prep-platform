import { LearningResource } from "@/types/platform";

export const GCSE_ENGLISH_LEARNING_RESOURCES: LearningResource[] = [
  {
    id: "lr-eng-read1",
    topicId: "topic-eng-read1",
    summaryMarkdown:
      "AO1 assesses your ability to identify explicit facts and infer implicit attitudes from unseen fiction and non-fiction extracts. On Paper 2 Question 2, AO1 also requires you to synthesise similarities or differences between two texts using concise embedded evidence.",
    keyRules: [
      "Explicit vs Implicit: explicit facts are directly stated on the page; implicit meanings are suggested through tone, action, or understatement.",
      "Synthesis Rule (Paper 2 Q2): pair a specific detail from Source A with a contrasting or matching detail from Source B, then infer what that difference reveals.",
      "Keep AO1 responses focused on *what* the text shows — save *how* language achieves effects for AO2.",
    ],
    formulae: [
      {
        label: "AO1 Synthesis Frame",
        expression: "Source A detail + inference -> whereas Source B detail + inference",
        note: "No language-technique terminology needed in Paper 2 Q2.",
      },
    ],
    workedExamples: [
      {
        title: "Inferring Implicit Attitude from Action",
        questionText:
          "Extract: 'Clara folded the unopened letter twice, slid it beneath the brass paperweight, and turned back to her ledger without looking up.' What does this imply about Clara's attitude toward the letter?",
        calculatorPolicy: "NON_CALCULATOR",
        marks: 2,
        steps: [
          {
            markCode: "AO1",
            working: "Focus on 'unopened', 'beneath the brass paperweight', and 'without looking up'.",
            explanation: "These deliberate actions show controlled avoidance or prioritising duty over curiosity.",
          },
        ],
        finalAnswer: "She is deliberately avoiding or suppressing engagement with its contents to stay focused on her work.",
      },
    ],
    commonMistakes: [
      {
        trap: "Paraphrasing the whole paragraph instead of selecting the precise clue.",
        correction: "Quote short 2–5 word phrases and state the exact inference directly.",
      },
    ],
  },
  {
    id: "lr-eng-lang1",
    topicId: "topic-eng-lang1",
    summaryMarkdown:
      "AO2 Language Analysis rewards zooming in on single words, semantic fields, verbs, and figurative imagery to explain the precise effect on the reader. Feature-spotting alone (naming a metaphor without unpacking its connotations) caps answers in Band 2.",
    keyRules: [
      "Always pair a named method (e.g. dynamic verb, sibilance, personification) with *why* that specific word choice creates a particular mood or impression.",
      "Zoom in on connotations: ask what associations a single verb or adjective carries beyond its literal definition.",
      "Avoid vague filler phrases like 'it makes the reader want to read on' — specify the exact emotion (unease, urgency, claustrophobia).",
    ],
    formulae: [
      {
        label: "AO2 What–How–Why Loop",
        expression: "Point (tone/idea) + Quote (2–4 words) + Zoom (word/method connotations & reader effect)",
      },
    ],
    workedExamples: [
      {
        title: "Zooming into Personification & Verb Choice",
        questionText:
          "Extract: 'The fog crept over the harbour wall, swallowing the lanterns one by one.' Explain the effect of 'swallowing'.",
        calculatorPolicy: "NON_CALCULATOR",
        marks: 2,
        steps: [
          {
            markCode: "AO2",
            working: "Identify personification in 'swallowing'; link to predation and erasure of light.",
            explanation: "Makes the fog feel predatory and inescapable as visibility disappears.",
          },
        ],
        finalAnswer: "Personifies the fog as a predatory force that actively consumes light and safety.",
      },
    ],
    commonMistakes: [
      {
        trap: "Saying 'the writer uses a metaphor to create an image in the reader's head'.",
        correction: "Name the exact image and explain what atmosphere or tension it builds.",
      },
    ],
  },
  {
    id: "lr-eng-struct",
    topicId: "topic-eng-struct",
    summaryMarkdown:
      "Structural analysis (Paper 1 Question 3) examines how a writer organises an entire extract across beginning, middle, and end — tracking shifts in focus, time, perspective, pace, and atmosphere.",
    keyRules: [
      "Think like a camera operator: wide-angle establishing shot -> close-up on a detail -> shift to internal thought or dialogue.",
      "Track structural contrasts: calm opening vs sudden disruption, or cyclical endings that echo the opening with changed meaning.",
      "Do not analyse individual word choices in Q3 — keep your lens on sequence, pacing, and transitions.",
    ],
    formulae: [
      {
        label: "Whole-Text Arc",
        expression: "Opening focus -> Turning-point shift -> Closing resolution or cliffhanger",
      },
    ],
    workedExamples: [
      {
        title: "Identifying a Structural Shift in Pacing",
        questionText:
          "An extract opens with three long, slow-paced paragraphs describing an empty station, then switches to single-line dialogue: 'Wait. Did you hear that?' Why does the writer make this shift?",
        calculatorPolicy: "NON_CALCULATOR",
        marks: 2,
        steps: [
          {
            markCode: "AO2",
            working: "Contrast the slow descriptive exposition with abrupt dialogue.",
            explanation: "The sudden change in pace jolts the reader out of stillness and signals immediate threat or suspense.",
          },
        ],
        finalAnswer: "To accelerate the pacing abruptly and rupture the quiet atmosphere with sudden suspense.",
      },
    ],
    commonMistakes: [
      {
        trap: "Analysing metaphors and adjectives in the Structure question.",
        correction: "Focus strictly on *where* attention moves, *when* pace changes, and *how* the opening links to the ending.",
      },
    ],
  },
  {
    id: "lr-eng-eval",
    topicId: "topic-eng-eval",
    summaryMarkdown:
      "AO4 (Paper 1 Q4) requires a critical, balanced judgement on a given statement about a text, supported by methods and quotes. AO3 (Paper 2 Q4) requires comparing two writers' attitudes and how they convey those perspectives.",
    keyRules: [
      "AO4 Evaluation: state clearly *to what extent* you agree, then prove your judgement by analysing the writer's methods.",
      "AO3 Comparison: use comparative connectives ('similarly', 'in contrast', 'whereas') in every paragraph and compare *attitudes/tones*, not just topics.",
      "Support every evaluative or comparative claim with concise, embedded quotations.",
    ],
    formulae: [
      {
        label: "AO3 Comparative Spine",
        expression: "Writer A attitude + method/quote <-> Comparative link <-> Writer B attitude + method/quote",
      },
    ],
    workedExamples: [
      {
        title: "Comparing Perspectives Across Eras",
        questionText:
          "Source A (1890) describes winter rail travel with stoic pride; Source B (2024) mocks commuter delays with sarcastic hyperbole. What is the key AO3 comparison?",
        calculatorPolicy: "NON_CALCULATOR",
        marks: 2,
        steps: [
          {
            markCode: "AO3",
            working: "Contrast tone: earnest endurance (Source A) vs ironic frustration (Source B).",
            explanation: "Both discuss rail disruption, but their attitudes and tonal methods diverge sharply.",
          },
        ],
        finalAnswer: "Source A adopts an earnest, stoic tone, whereas Source B uses sarcastic exaggeration to express frustration.",
      },
    ],
    commonMistakes: [
      {
        trap: "Writing two separate summaries of Source A and Source B without comparing attitudes.",
        correction: "Weave Source A and Source B together around shared themes and contrasting tones.",
      },
    ],
  },
  {
    id: "lr-eng-trans",
    topicId: "topic-eng-trans",
    summaryMarkdown:
      "AO5 rewards imaginative, well-structured descriptive/narrative writing (Paper 1 Q5) and persuasive, audience-aware transactional writing such as articles, speeches, and letters (Paper 2 Q5).",
    keyRules: [
      "Plan a 4-part arc before writing: Drop-in hook -> Shift/Zoom -> Climax or Counter-argument -> Cyclical echo.",
      "Match form, audience, and purpose (PAF): a broadsheet article uses measured authority; a speech uses direct address and tricolon.",
      "In persuasive writing, acknowledge and dismantle the strongest counter-argument to show mature control.",
    ],
    formulae: [
      {
        label: "Paper 2 Q5 Persuasive Arc",
        expression: "Hook + Thesis -> Evidence/Anecdote -> Counter-argument & Rebuttal -> Resonant Call to Action",
      },
    ],
    workedExamples: [
      {
        title: "Handling a Counter-Argument",
        questionText:
          "In a speech arguing for later school start times, how should you introduce the opposing view?",
        calculatorPolicy: "NON_CALCULATOR",
        marks: 2,
        steps: [
          {
            markCode: "AO5",
            working: "Concede the practical concern briefly ('Critics rightly note transport logistics...'), then pivot ('Yet...') with stronger evidence.",
            explanation: "Shows balanced authority rather than one-sided ranting.",
          },
        ],
        finalAnswer: "Acknowledge the strongest opposing concern briefly before dismantling it with evidence.",
      },
    ],
    commonMistakes: [
      {
        trap: "Trying to cram every possible plot twist into Paper 1 Q5.",
        correction: "Zoom deeply into one focused scene or turning point with rich sensory control.",
      },
    ],
  },
  {
    id: "lr-eng-spag",
    topicId: "topic-eng-spag",
    summaryMarkdown:
      "AO6 accounts for 16 marks on each writing paper (32 marks total across the GCSE). Top-band AO6 requires accurate sentence demarcation, varied clause structures, purposeful punctuation (; : —), and ambitious, natural vocabulary.",
    keyRules: [
      "Never join two independent clauses with a comma alone (comma splice) — use a full stop, semicolon, or coordinating conjunction.",
      "Use a colon (:) to introduce an explanation, dramatic reveal, or list after a complete main clause.",
      "Vary sentence openings (participle phrases, fronted adverbials, short single-clause impact sentences) for deliberate rhythm.",
    ],
    formulae: [
      {
        label: "Comma Splice Fix",
        expression: "Clause 1, Clause 2 (Error) -> Clause 1; Clause 2  OR  Clause 1. Clause 2",
      },
    ],
    workedExamples: [
      {
        title: "Fixing a Comma Splice",
        questionText:
          "Original: 'The bell rang, the corridor emptied within seconds.' How should this be punctuated for Band 4 AO6?",
        calculatorPolicy: "NON_CALCULATOR",
        marks: 2,
        steps: [
          {
            markCode: "AO6",
            working: "Both halves are independent clauses; join with a semicolon to show immediate cause and effect.",
            explanation: "Replacing the comma with ';' fixes the splice and demonstrates controlled punctuation.",
          },
        ],
        finalAnswer: "The bell rang; the corridor emptied within seconds.",
      },
    ],
    commonMistakes: [
      {
        trap: "Overusing exclamation marks or forcing obscure thesaurus words that don't fit the tone.",
        correction: "Choose precise, natural verbs and deploy semicolons/colons cleanly where logic calls for them.",
      },
    ],
  },
];
