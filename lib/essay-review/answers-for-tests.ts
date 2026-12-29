import type { Check, Review } from "./read-answer.ts";

/** An essay and what the two agents really said about it, shortened. */
export const essayText = `My job has taught me many skills. I learned to draw blood. I learned to use the clinic's record system.

One afternoon our interpreter was sick and a patient could not explain her pain. I called an interpreter by phone and stayed with her until the doctor came. This showed me that communication is important in medicine.

I want to become a doctor because I like science and I like to help people.`;

export const review: Review = {
  outline: ["Lists skills learned on the job; adds nothing new."],
  summary: "The student wants to become a doctor because they like science and helping people.",
  fixFirst: {
    text: "The first paragraph could be trimmed to make the interpreter story the center.",
    question: "Which single moment at the clinic made you most sure you wanted to be a doctor?",
  },
  missing: [
    {
      text: "Why a doctor",
      question: "What do you want to do as a doctor that you cannot do as a nurse?",
    },
  ],
  places: [
    {
      quote: "I learned to draw blood. I learned to use the clinic's record system.",
      rule: "Reads like a list",
      reason: "The paragraph names tasks but does not say what any of them meant.",
      question: "Which of these tasks taught you something that still shapes you?",
    },
    {
      quote: "One afternoon our interpreter was sick and a patient could not explain her pain.",
      rule: "No lesson learned",
      reason: "The thought after this moment stays general.",
      question: "What did you take from it that you would not have known before?",
    },
    {
      quote: "I want to become a doctor because I like science and I like to help people.",
      rule: "Too general",
      reason: "Nearly any applicant could write this sentence.",
      question: "What specific moment made you want a career in medicine?",
    },
  ],
  strong: [
    {
      quote: "I called an interpreter by phone and stayed with her until the doctor came.",
      reason: "A concrete action that shows what the student did when a patient was stuck.",
    },
  ],
};

export const check: Check = {
  notes: [
    { number: 1, reason: "Every detail matches the essay.", keep: true },
    { number: 2, reason: "It's a matter of taste, not a factual error.", keep: false },
    { number: 3, reason: "The essay answers this.", keep: false },
    { number: 4, reason: "The quoted sentences do list tasks.", keep: true },
    { number: 5, reason: "The essay does give a lesson after the story.", keep: false },
    { number: 6, reason: "Any applicant could write it.", keep: true },
    { number: 7, reason: "The praise is earned.", keep: true },
  ],
};
