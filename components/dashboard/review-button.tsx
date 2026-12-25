import { setReviewed } from "@/actions/students";

type ReviewButtonProps = { studentId: number; name: string; isReviewed: boolean };

export function ReviewButton({ studentId, name, isReviewed }: ReviewButtonProps) {
  return (
    <form
      action={setReviewed.bind(null, studentId, !isReviewed)}
      className="flex items-baseline justify-end gap-2 text-quiet"
    >
      {isReviewed && "Reviewed"}
      <button
        className={`-my-3 min-h-11 cursor-pointer font-semibold whitespace-nowrap text-brand underline-offset-4 hover:underline ${isReviewed ? "" : "lg:-my-2 lg:min-h-9 lg:rounded-full lg:border lg:border-line lg:px-3.5 lg:hover:border-field lg:hover:no-underline"}`}
      >
        {isReviewed ? "Undo" : "Mark reviewed"}
        <span className="sr-only">: {name}</span>
      </button>
    </form>
  );
}
