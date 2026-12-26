const dashboardQuestions = [
  "Who should I start with?",
  "What do I owe students?",
  "Who has an interview but no mock interview?",
];

const studentQuestions = [
  "What should I talk about with this student?",
  "Where does this student stand?",
];

type ReadyQuestionsProps = { isStudentPage: boolean; onAsk: (question: string) => void };

export function ReadyQuestions({ isStudentPage, onAsk }: ReadyQuestionsProps) {
  const questions = [
    ...(isStudentPage ? studentQuestions : dashboardQuestions),
    'What does "Needs attention" mean?',
  ];

  return (
    <ul className="space-y-2">
      {questions.map((question) => (
        <li key={question}>
          <button
            type="button"
            onClick={() => onAsk(question)}
            className="min-h-11 w-full cursor-pointer rounded-lg border border-line bg-card px-3 py-2 text-left font-medium text-brand hover:bg-calm"
          >
            {question}
          </button>
        </li>
      ))}
    </ul>
  );
}
