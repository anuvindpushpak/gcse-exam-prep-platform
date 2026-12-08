import { QuestionItem } from "@/types/platform";

export const GCSE_ENGLISH_QUESTIONS: QuestionItem[] = [
  // --------------------------------------------------------------------------
  // TOPIC E1: AO1 Inference & Synthesis
  // --------------------------------------------------------------------------
  {
    id: "q-eng-read-1",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-eng-read1",
    subtopicName: "Implicit Meaning & Inference (AO1)",
    tier: "FOUNDATION",
    targetGrade: 5,
    difficulty: 2,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO1",
    questionType: "MULTIPLE_CHOICE",
    stemMarkdown:
      "**Extract:** *'Arthur checked his pocket watch for the fourth time in two minutes, though the platform clock stood directly above his head. When the whistle finally sounded, he exhaled so sharply that his spectacles misted.'*\n\nWhat can the reader **most accurately infer** about Arthur's state of mind?",
    options: [
      "A) He is impatient and anxious because his watch has stopped working.",
      "B) He is experiencing acute nervous tension and relief at the train's arrival.",
      "C) He is angry with the station staff for running a late service.",
      "D) He has poor eyesight and cannot read the large platform clock.",
    ],
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [],
      finalAccuracyMarks: 2,
      finalMarkCode: "A1",
      acceptedFinalAnswers: [
        "B) He is experiencing acute nervous tension and relief at the train's arrival.",
        "B",
      ],
      misconceptions: [
        {
          wrongAnswer:
            "A) He is impatient and anxious because his watch has stopped working.",
          tag: "AO1_UNSUPPORTED_SPECULATION",
          diagnosticFeedback:
            "Nothing in the extract suggests his watch is broken — checking it repeatedly despite a clock overhead signals nervous restlessness, not a faulty watch.",
        },
      ],
    },
    workedSolutionMarkdown:
      "**AO1 Inference:** Repeatedly checking a watch when a clock is already visible is a classic behavioural cue of nervous tension, and the sharp exhale ('spectacles misted') confirms sudden physical relief.",
    commonMistakeHint:
      "Base every AO1 inference strictly on textual clues rather than inventing unstated plot details.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified AO1 inference calibration"],
    },
    version: 1,
  },
  {
    id: "q-eng-read-2",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-eng-read1",
    subtopicName: "Comparative Synthesis (Paper 2 Q2)",
    tier: "FOUNDATION",
    targetGrade: 5,
    difficulty: 3,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO1",
    questionType: "MULTIPLE_CHOICE",
    stemMarkdown:
      "**Source A (1884):** *'The winter market was a maze of shouting vendors, steaming chestnut braziers, and elbows jostling for space.'*\n**Source B (2024):** *'The artisan food hall hummed quietly; shoppers tapped cards at minimalist stalls without exchanging a word.'*\n\nWhich statement provides the **best AO1 synthesis** of the difference between the two markets?",
    options: [
      "A) Source A uses sensory imagery like 'steaming' to create atmosphere, whereas Source B uses alliteration.",
      "B) Source A portrays a loud, physically crowded environment, whereas Source B depicts a quiet, socially detached shopping experience.",
      "C) Source A is better written because 19th-century markets were more authentic than modern food halls.",
      "D) Both markets sell winter food, though Source B is located indoors while Source A is outdoors.",
    ],
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [],
      finalAccuracyMarks: 2,
      finalMarkCode: "A1",
      acceptedFinalAnswers: [
        "B) Source A portrays a loud, physically crowded environment, whereas Source B depicts a quiet, socially detached shopping experience.",
        "B",
      ],
      misconceptions: [
        {
          wrongAnswer:
            "A) Source A uses sensory imagery like 'steaming' to create atmosphere, whereas Source B uses alliteration.",
          tag: "AO1_CONFUSED_WITH_AO2",
          diagnosticFeedback:
            "Option A drifts into AO2 language technique analysis. Paper 2 Question 2 (AO1) rewards synthesising differences in *content and experience*, not naming literary devices.",
        },
      ],
    },
    workedSolutionMarkdown:
      "**AO1 Synthesis:** Compare the human experience directly: loud/crowded ('shouting', 'jostling') vs quiet/detached ('hummed quietly', 'without exchanging a word').",
    commonMistakeHint:
      "In Paper 2 Q2, focus on *what* differs between the two texts rather than naming language techniques.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified Paper 2 Q2 synthesis focus"],
    },
    version: 1,
  },

  // --------------------------------------------------------------------------
  // TOPIC E2: AO2 Language Analysis
  // --------------------------------------------------------------------------
  {
    id: "q-eng-lang-1",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-eng-lang1",
    subtopicName: "Verb & Imagery Analysis (AO2)",
    tier: "FOUNDATION",
    targetGrade: 6,
    difficulty: 3,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO2",
    questionType: "MULTIPLE_CHOICE",
    stemMarkdown:
      "**Extract:** *'The tide clawed at the crumbling sea wall, dragging loose stones back into the black water.'*\n\nWhich analysis **best achieves Band 4 AO2** for the writer's use of *'clawed'*?",
    options: [
      "A) The writer uses a metaphor ('clawed') to create a strong picture in the reader's mind and make them want to read on.",
      "B) The dynamic verb 'clawed' personifies the sea as an aggressive predator, suggesting relentless, violent erosion of the coast's defences.",
      "C) 'Clawed' is a past-tense verb showing that the sea wall was damaged by waves during a storm.",
      "D) The writer uses sibilance in 'sea' and 'stones' to make the water sound peaceful and calm.",
    ],
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [],
      finalAccuracyMarks: 2,
      finalMarkCode: "A1",
      acceptedFinalAnswers: [
        "B) The dynamic verb 'clawed' personifies the sea as an aggressive predator, suggesting relentless, violent erosion of the coast's defences.",
        "B",
      ],
      misconceptions: [
        {
          wrongAnswer:
            "A) The writer uses a metaphor ('clawed') to create a strong picture in the reader's mind and make them want to read on.",
          tag: "AO2_GENERIC_EFFECT",
          diagnosticFeedback:
            "Avoid generic phrases like 'creates a picture' or 'makes the reader want to read on'. Specify the exact predatory connotations of 'clawed'.",
        },
      ],
    },
    workedSolutionMarkdown:
      "**AO2 Precision:** Naming the method ('personifies', 'dynamic verb') AND unpacking the specific predatory connotation ('aggressive predator', 'relentless erosion') earns top-band AO2 credit.",
    commonMistakeHint:
      "Never stop at 'makes the reader want to read on' — name the exact atmosphere or threat created.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified AO2 effect-analysis rubric"],
    },
    version: 1,
  },
  {
    id: "q-eng-lang-2",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-eng-lang1",
    subtopicName: "Semantic Fields & Tone (AO2)",
    tier: "FOUNDATION",
    targetGrade: 6,
    difficulty: 3,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO2",
    questionType: "MULTIPLE_CHOICE",
    stemMarkdown:
      "**Extract:** *'Glass towers pierced the mist; steel corridors hummed with sterile efficiency; every badge-tap was logged to the millisecond.'*\n\nWhat **semantic field** is established across this description, and what is its effect?",
    options: [
      "A) A semantic field of nature ('mist'), showing the city is peaceful and welcoming.",
      "B) A semantic field of clinical technology and surveillance ('steel', 'sterile', 'logged'), evoking cold, dehumanised control.",
      "C) A semantic field of architecture ('towers', 'corridors'), celebrating modern engineering.",
      "D) A semantic field of sound ('hummed', 'badge-tap'), making the workplace seem lively and friendly.",
    ],
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [],
      finalAccuracyMarks: 2,
      finalMarkCode: "A1",
      acceptedFinalAnswers: [
        "B) A semantic field of clinical technology and surveillance ('steel', 'sterile', 'logged'), evoking cold, dehumanised control.",
        "B",
      ],
      misconceptions: [],
    },
    workedSolutionMarkdown:
      "**AO2 Semantic Field:** Grouping 'steel', 'sterile', and 'logged to the millisecond' reveals a deliberate clinical/surveillance pattern that conveys cold control.",
    commonMistakeHint:
      "Look across 3+ words in the sentence to spot the shared tonal pattern (semantic field).",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified semantic field analysis"],
    },
    version: 1,
  },

  // --------------------------------------------------------------------------
  // TOPIC E3: AO2 Structure (Paper 1 Q3)
  // --------------------------------------------------------------------------
  {
    id: "q-eng-struct-1",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-eng-struct",
    subtopicName: "Focus Shifts & Zooming (AO2 Structure)",
    tier: "FOUNDATION",
    targetGrade: 6,
    difficulty: 3,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO2",
    questionType: "MULTIPLE_CHOICE",
    stemMarkdown:
      "In Paper 1 Question 3 (*'How has the writer structured the text to interest you as a reader?'*), an extract begins with a panoramic description of a snowbound valley, narrows onto a single flickering cabin window, and ends inside the cabin with an unlatched door swinging open.\n\nWhich comment **most effectively analyses structure**?",
    options: [
      "A) The adjective 'flickering' suggests the candle inside is weak and about to go out.",
      "B) The writer zooms progressively from a wide landscape to an interior threshold, narrowing the reader's focus to build claustrophobic suspense.",
      "C) The snowbound valley is a metaphor for the character's lonely childhood.",
      "D) The writer uses short sentences in paragraph two to make the snow sound cold.",
    ],
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [],
      finalAccuracyMarks: 2,
      finalMarkCode: "A1",
      acceptedFinalAnswers: [
        "B) The writer zooms progressively from a wide landscape to an interior threshold, narrowing the reader's focus to build claustrophobic suspense.",
        "B",
      ],
      misconceptions: [
        {
          wrongAnswer:
            "A) The adjective 'flickering' suggests the candle inside is weak and about to go out.",
          tag: "AO2_LANGUAGE_IN_STRUCTURE_Q",
          diagnosticFeedback:
            "Option A analyses an individual adjective (Language / Q2), whereas Question 3 specifically assesses *structural* shifts in focus, perspective, and pacing.",
        },
      ],
    },
    workedSolutionMarkdown:
      "**AO2 Structure:** Tracking the camera movement from panoramic exterior -> single window -> interior threshold explains *how* sequence and narrowing focus create suspense.",
    commonMistakeHint:
      "In Paper 1 Q3, talk about *focus, perspective, pacing, and transitions* — not single-word metaphors.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified Paper 1 Q3 structural focus"],
    },
    version: 1,
  },
  {
    id: "q-eng-struct-2",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-eng-struct",
    subtopicName: "Cyclical Framing & Endings (AO2 Structure)",
    tier: "FOUNDATION",
    targetGrade: 7,
    difficulty: 4,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO2",
    questionType: "MULTIPLE_CHOICE",
    stemMarkdown:
      "A short story opens with the narrator admiring an heirloom clock ticking steadily on the mantelpiece, and closes with the exact same image of the clock — except now its glass face is cracked and the hands have stopped.\n\nWhat structural technique is used, and what is its impact?",
    options: [
      "A) Linear chronology, showing that events happened in strict time order.",
      "B) Cyclical structure with a deliberate contrast, underscoring how the central crisis has permanently shattered the household's normality.",
      "C) Flashback (analepsis), revealing what happened before the narrator was born.",
      "D) Dialogue-driven exposition, introducing a new character at the end.",
    ],
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [],
      finalAccuracyMarks: 2,
      finalMarkCode: "A1",
      acceptedFinalAnswers: [
        "B) Cyclical structure with a deliberate contrast, underscoring how the central crisis has permanently shattered the household's normality.",
        "B",
      ],
      misconceptions: [],
    },
    workedSolutionMarkdown:
      "**AO2 Cyclical Structure:** Returning to the opening motif in a damaged state highlights irreversible change across the narrative arc.",
    commonMistakeHint:
      "When an ending echoes the opening motif with a twist, name it as a cyclical structure and explain what changed.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified cyclical framing question"],
    },
    version: 1,
  },

  // --------------------------------------------------------------------------
  // TOPIC E4: AO4 Evaluation & AO3 Perspective Comparison
  // --------------------------------------------------------------------------
  {
    id: "q-eng-eval-1",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-eng-eval",
    subtopicName: "Critical Evaluation (Paper 1 Q4 · AO4)",
    tier: "FOUNDATION",
    targetGrade: 7,
    difficulty: 3,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO2",
    questionType: "MULTIPLE_CHOICE",
    stemMarkdown:
      "**Paper 1 Q4 Statement:** *'A student said: The writer makes the rescue team seem heroic yet completely overwhelmed by the storm. To what extent do you agree?'*\n\nWhich opening sentence sets up the **strongest AO4 evaluative response**?",
    options: [
      "A) I completely agree because the rescue team are brave and the storm is very big.",
      "B) I largely agree: while the writer highlights the crew's disciplined resolve through clipped dialogue, relentless sensory imagery of the gale exposes their vulnerability.",
      "C) The writer uses a simile in line 4 and a long sentence in line 9 to describe the rescue.",
      "D) I disagree because rescue teams are trained professionals who never feel overwhelmed.",
    ],
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [],
      finalAccuracyMarks: 2,
      finalMarkCode: "A1",
      acceptedFinalAnswers: [
        "B) I largely agree: while the writer highlights the crew's disciplined resolve through clipped dialogue, relentless sensory imagery of the gale exposes their vulnerability.",
        "B",
      ],
      misconceptions: [
        {
          wrongAnswer:
            "A) I completely agree because the rescue team are brave and the storm is very big.",
          tag: "AO4_MISSING_METHODS",
          diagnosticFeedback:
            "AO4 requires evaluating *how the writer's methods* shape the reader's judgement — not just agreeing with the statement in everyday words.",
        },
      ],
    },
    workedSolutionMarkdown:
      "**AO4 Evaluation:** Nuanced agreement ('largely agree') paired immediately with writer's methods ('clipped dialogue', 'sensory imagery') launches a Band 4 evaluation.",
    commonMistakeHint:
      "Always link your judgement ('to what extent') directly to the writer's methods.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified AO4 evaluative thesis"],
    },
    version: 1,
  },
  {
    id: "q-eng-eval-2",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-eng-eval",
    subtopicName: "Comparing Writers' Perspectives (Paper 2 Q4 · AO3)",
    tier: "FOUNDATION",
    targetGrade: 7,
    difficulty: 4,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO3",
    questionType: "MULTIPLE_CHOICE",
    stemMarkdown:
      "**Source A (1862 diary):** *'We endured four days of sleet with quiet fortitude, grateful for a dry crust at dusk.'*\n**Source B (2023 column):** *'Ten minutes of drizzle caused our commuters to declare a humanitarian crisis on social media.'*\n\nWhich statement **best compares the writers' attitudes (AO3)**?",
    options: [
      "A) Both writers travelled in bad weather and ate simple food at the end of the day.",
      "B) Source A conveys humble resilience through understated tone, whereas Source B employs ironic hyperbole ('humanitarian crisis') to satirise modern impatience.",
      "C) Source A is written in the past tense while Source B is about social media.",
      "D) Source B is more accurate because modern journalists use statistics.",
    ],
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [],
      finalAccuracyMarks: 2,
      finalMarkCode: "A1",
      acceptedFinalAnswers: [
        "B) Source A conveys humble resilience through understated tone, whereas Source B employs ironic hyperbole ('humanitarian crisis') to satirise modern impatience.",
        "B",
      ],
      misconceptions: [],
    },
    workedSolutionMarkdown:
      "**AO3 Comparison:** Pairing both writers' *attitudes* ('humble resilience' vs 'satirising modern impatience') AND their *methods* ('understated tone' vs 'ironic hyperbole') hits Paper 2 Q4 Band 4.",
    commonMistakeHint:
      "Paper 2 Q4 must compare **viewpoints/tones AND methods** side by side.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified AO3 perspective comparison"],
    },
    version: 1,
  },

  // --------------------------------------------------------------------------
  // TOPIC E5: AO5 Transactional & Creative Craft
  // --------------------------------------------------------------------------
  {
    id: "q-eng-trans-1",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-eng-trans",
    subtopicName: "Audience, Register & Rhetoric (AO5)",
    tier: "FOUNDATION",
    targetGrade: 6,
    difficulty: 3,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO2",
    questionType: "MULTIPLE_CHOICE",
    stemMarkdown:
      "**Paper 2 Q5 Task:** *'Write a formal letter to your local council arguing for safer, well-lit cycle lanes.'*\n\nWhich opening paragraph demonstrates the **most effective AO5 control of register and purpose**?",
    options: [
      "A) Hi Council, I'm writing because cycling in town is super scary at night and you really need to fix it ASAP!!",
      "B) Dear Councillors, Every winter evening, residents face an avoidable choice: risk unlit junctions on two wheels or add another car to already gridlocked roads.",
      "C) Cycle lanes are a good idea. In this letter I am going to give three reasons why lights are important.",
      "D) Once upon a time, the streets of our town were quiet and safe for everyone who rode a bicycle.",
    ],
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [],
      finalAccuracyMarks: 2,
      finalMarkCode: "A1",
      acceptedFinalAnswers: [
        "B) Dear Councillors, Every winter evening, residents face an avoidable choice: risk unlit junctions on two wheels or add another car to already gridlocked roads.",
        "B",
      ],
      misconceptions: [
        {
          wrongAnswer:
            "A) Hi Council, I'm writing because cycling in town is super scary at night and you really need to fix it ASAP!!",
          tag: "AO5_REGISTER_MISMATCH",
          diagnosticFeedback:
            "Casual slang ('Hi', 'super scary', 'ASAP!!') undermines formal persuasive authority when addressing local officials.",
        },
      ],
    },
    workedSolutionMarkdown:
      "**AO5 Register:** Formal salutation, inclusive civic framing ('residents'), and a crisp dilemma ('either... or...') establish immediate authority.",
    commonMistakeHint:
      "Match your opening salutation and tone strictly to the target audience.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified AO5 transactional register"],
    },
    version: 1,
  },
  {
    id: "q-eng-trans-2",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-eng-trans",
    subtopicName: "Show, Don't Tell (Paper 1 Q5 · AO5)",
    tier: "FOUNDATION",
    targetGrade: 7,
    difficulty: 3,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO2",
    questionType: "MULTIPLE_CHOICE",
    stemMarkdown:
      "**Paper 1 Q5 Descriptive Craft:** Which sentence **best applies 'show, don't tell'** to convey extreme winter cold?",
    options: [
      "A) It was very, very cold outside and the freezing wind made everyone feel miserable.",
      "B) Frost feathered the inside of the latch; when Mara pulled the gate, the iron bit through her woollen gloves.",
      "C) The temperature had dropped below zero degrees Celsius because it was January.",
      "D) She knew it was freezing cold as soon as she walked out of the front door.",
    ],
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [],
      finalAccuracyMarks: 2,
      finalMarkCode: "A1",
      acceptedFinalAnswers: [
        "B) Frost feathered the inside of the latch; when Mara pulled the gate, the iron bit through her woollen gloves.",
        "B",
      ],
      misconceptions: [],
    },
    workedSolutionMarkdown:
      "**AO5 Craft:** Sensory physical details ('Frost feathered', 'iron bit through her woollen gloves') let the reader feel the cold without naming the adjective 'cold'.",
    commonMistakeHint:
      "Replace abstract adjectives ('very cold', 'scary') with concrete physical sensations.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified descriptive craft question"],
    },
    version: 1,
  },

  // --------------------------------------------------------------------------
  // TOPIC E6: AO6 Technical Accuracy & Punctuation
  // --------------------------------------------------------------------------
  {
    id: "q-eng-spag-1",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-eng-spag",
    subtopicName: "Eliminating Comma Splices (AO6)",
    tier: "FOUNDATION",
    targetGrade: 6,
    difficulty: 2,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO1",
    questionType: "MULTIPLE_CHOICE",
    stemMarkdown:
      "Which sentence is **punctuated accurately** with **no comma splice**?",
    options: [
      "A) The library was silent, only the rain tapped against the skylight.",
      "B) The library was silent; only the rain tapped against the skylight.",
      "C) The library was silent, therefore, only the rain tapped against the skylight.",
      "D) The library was silent only the rain tapped against the skylight.",
    ],
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [],
      finalAccuracyMarks: 2,
      finalMarkCode: "A1",
      acceptedFinalAnswers: [
        "B) The library was silent; only the rain tapped against the skylight.",
        "B",
      ],
      misconceptions: [
        {
          wrongAnswer:
            "A) The library was silent, only the rain tapped against the skylight.",
          tag: "AO6_COMMA_SPLICE",
          diagnosticFeedback:
            "Both halves are complete independent clauses. Joining them with a comma alone creates a comma splice, which caps AO6 marks.",
        },
      ],
    },
    workedSolutionMarkdown:
      "**AO6 Demarcation:** A semicolon cleanly links two closely related independent clauses without a comma splice.",
    commonMistakeHint:
      "Check both sides of every comma: if each side could stand alone as a sentence, use a full stop or semicolon instead.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified AO6 comma splice check"],
    },
    version: 1,
  },
  {
    id: "q-eng-spag-2",
    specId: "spec-edexcel-1ma1",
    topicId: "topic-eng-spag",
    subtopicName: "Controlled Colon & Embedded Clause Usage (AO6)",
    tier: "FOUNDATION",
    targetGrade: 7,
    difficulty: 3,
    calculatorPolicy: "NON_CALCULATOR",
    assessmentObjective: "AO1",
    questionType: "MULTIPLE_CHOICE",
    stemMarkdown:
      "Which sentence uses a **colon (:)** and **commas for an embedded clause** with complete technical accuracy?",
    options: [
      "A) Only one obstacle remained, the tide, which had risen faster than expected: blocked the causeway.",
      "B) Only one obstacle remained: the tide—rising faster than anyone had predicted—now sealed the causeway.",
      "C) Only one obstacle remained: the tide, which had risen faster than expected, now sealed the causeway.",
      "D) Only one obstacle: remained the tide which had risen faster than expected, now sealed the causeway.",
    ],
    totalMarks: 2,
    markScheme: {
      totalMarks: 2,
      workingSteps: [],
      finalAccuracyMarks: 2,
      finalMarkCode: "A1",
      acceptedFinalAnswers: [
        "C) Only one obstacle remained: the tide, which had risen faster than expected, now sealed the causeway.",
        "C",
      ],
      misconceptions: [],
    },
    workedSolutionMarkdown:
      "**AO6 Punctuation:** A complete main clause ('Only one obstacle remained') precedes the colon, and paired commas cleanly bracket the non-defining relative clause (', which had risen faster than expected,').",
    commonMistakeHint:
      "A colon should always follow a grammatically complete clause.",
    lifecycleStatus: "PUBLISHED",
    validationReport: {
      symbolicCheckPassed: true,
      verifiedAt: "2026-12-08T00:00:00Z",
      validatorNotes: ["Verified AO6 colon & parenthetical comma check"],
    },
    version: 1,
  },
];
