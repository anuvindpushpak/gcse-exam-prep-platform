import assert from "node:assert";
import { EDEXCEL_FOUNDATION_QUESTIONS } from "../src/content/edexcel-1ma1-foundation/questions";
import {
  ALL_COURSE_BANK_SPECS,
  GENERATED_500_QUESTIONS_BY_COURSE,
} from "../src/content/question-banks/expand-500";
import {
  pickNonRepeatingQuestionsForSubscriber,
  readDb,
} from "../src/lib/db/store";
import {
  areExpressionsEquivalent,
  checkFractionSimplification,
  gradeQuestionResponse,
  runSymbolicValidationAgent,
} from "../src/lib/engine/grader";

console.log("Running Assessment Engine & Symbolic Grader Verification Suite...");

// 1. Test Numeric & Fractional Equivalence
assert.strictEqual(
  areExpressionsEquivalent("7/20", "0.35"),
  true,
  "7/20 should equal 0.35"
);
assert.strictEqual(
  areExpressionsEquivalent("£600", "600"),
  true,
  "Currency symbol £ should normalise cleanly"
);

// 2. Test Algebraic Equivalence
assert.strictEqual(
  areExpressionsEquivalent("10x + 4", "4 + 10x"),
  true,
  "Commutative algebraic expressions 10x + 4 and 4 + 10x should be equivalent"
);
assert.strictEqual(
  areExpressionsEquivalent("4(2x + 3) + 2(x - 4)", "10x + 4"),
  false,
  "Unexpanded expression with brackets must not pass as final simplified answer"
);

// 3. Test Fraction Simplification Detection
const unsimp = checkFractionSimplification("18/30");
assert.strictEqual(unsimp.isFraction, true);
assert.strictEqual(unsimp.isSimplified, false, "18/30 is not simplified");

const simp = checkFractionSimplification("3/5");
assert.strictEqual(simp.isFraction, true);
assert.strictEqual(simp.isSimplified, true, "3/5 is simplified");

// 4. Test Partial Method Marks (M1 A0) when unsimplified fraction is given
const vennQuestion = EDEXCEL_FOUNDATION_QUESTIONS.find((q) => q.id === "q-stat-1")!;
const unsimpGrade = gradeQuestionResponse(vennQuestion, "18/30", {});
assert.strictEqual(
  unsimpGrade.marksAwarded,
  1,
  "Unsimplified 18/30 should award 1/2 (M1 A0) marks"
);
assert.strictEqual(unsimpGrade.methodMarksAwarded, 1);
assert.strictEqual(unsimpGrade.accuracyMarksAwarded, 0);

// 5. Test Full Marks (M1 A1) when simplified fraction is given
const simpGrade = gradeQuestionResponse(vennQuestion, "3/5", {});
assert.strictEqual(simpGrade.marksAwarded, 2);
assert.strictEqual(simpGrade.isFullyCorrect, true);

// 6. Test Step-Input Method Marks (M1) when Final Answer is Wrong
const reversePctQuestion = EDEXCEL_FOUNDATION_QUESTIONS.find((q) => q.id === "q-fdp-2")!;
const partialStepResult = gradeQuestionResponse(reversePctQuestion, "590", {
  "q-fdp-2-s1": "0.85",
  "q-fdp-2-s2": "510/0.85",
});
assert.strictEqual(
  partialStepResult.marksAwarded,
  2,
  "Correct intermediate steps should earn 2/3 M1 marks even if final answer is wrong"
);

// 7. Test Misconception Detection
const bidmasQuestion = EDEXCEL_FOUNDATION_QUESTIONS.find((q) => q.id === "q-num-1")!;
const miscResult = gradeQuestionResponse(bidmasQuestion, "136", {});
assert.strictEqual(miscResult.marksAwarded, 0);
assert.strictEqual(
  miscResult.detectedMisconception?.tag,
  "BIDMAS_SUBTRACTION_FIRST",
  "Should detect BIDMAS subtraction-first misconception"
);

// 8. Validate ALL Published Questions in the Question Bank with Agent 3 (Symbolic Validator)
const publishedQuestions = EDEXCEL_FOUNDATION_QUESTIONS.filter(
  (q) => q.lifecycleStatus === "PUBLISHED"
);
assert.ok(
  publishedQuestions.length >= 24,
  `Expected at least 24 published questions, found ${publishedQuestions.length}`
);

for (const q of publishedQuestions) {
  const report = runSymbolicValidationAgent(q);
  assert.strictEqual(
    report.passed,
    true,
    `Question ${q.id} failed symbolic validation: ${report.notes.join("; ")}`
  );
}

// 9. Verify ALL 10 courses have 500+ unique published questions and every generated question grades cleanly
const db = readDb();
for (const spec of ALL_COURSE_BANK_SPECS) {
  const topicSet = new Set(spec.topicIds);
  const courseQuestions = db.questions.filter(
    (q) => q.lifecycleStatus === "PUBLISHED" && topicSet.has(q.topicId)
  );
  assert.ok(
    courseQuestions.length >= 500,
    `Course ${spec.courseKey} has ${courseQuestions.length} questions, expected >= 500`
  );
  const generated = GENERATED_500_QUESTIONS_BY_COURSE[spec.courseKey] || [];
  for (const gq of generated) {
    const res = gradeQuestionResponse(gq, gq.markScheme.acceptedFinalAnswers[0], {});
    assert.strictEqual(
      res.isFullyCorrect,
      true,
      `Generated question ${gq.id} failed grading check: ${res.overallFeedback}`
    );
  }
}

// 10. Verify Weekly Subscriber Non-Repeating 500-Question Rule
const seenWeeklyIds = new Set<string>();
const simStudentId = "test-weekly-nonrepeat-student";
for (let w = 0; w < 125; w++) {
  const picked = pickNonRepeatingQuestionsForSubscriber(
    db,
    simStudentId,
    "WEEKLY_HIGHER_MEMBERSHIP",
    "gcse-maths-higher",
    4
  );
  assert.strictEqual(picked.length, 4);
  for (const id of picked) {
    assert.strictEqual(
      seenWeeklyIds.has(id),
      false,
      `Question ${id} repeated before 500 questions (at week ${w + 1})`
    );
    seenWeeklyIds.add(id);
  }
  db.assessmentTemplates.push({
    id: `sim-sprint-${w}`,
    specId: "spec-edexcel-1ma1",
    slug: `sim-sprint-${w}`,
    title: `Sim ${w}`,
    subtitle: "Sim",
    mode: "WEEKLY_CHALLENGE",
    calculatorPolicy: "CALCULATOR_ALLOWED",
    timeLimitMinutes: 25,
    totalMarks: 8,
    passMarkGrade4: 5,
    requiresEntitlement: "WEEKLY_HIGHER_MEMBERSHIP",
    ownerStudentId: simStudentId,
    questionIds: picked,
  });
}
assert.strictEqual(seenWeeklyIds.size, 500, "Should serve 500 unique questions with zero repeats");

console.log(
  `✅ All Grader unit tests, ${publishedQuestions.length} flagship validations, and 10x500+ non-repeating question banks passed!`
);

