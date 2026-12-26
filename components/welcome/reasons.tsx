const reasons = [
  {
    title: "Reasons, not scores",
    text: "Simple date checks decide the order, so you always see why a student is on top.",
  },
  {
    title: "One click away",
    text: "Names, counts and dates open the exact place they talk about.",
  },
  {
    title: "Ask in plain words",
    text: "A small AI helper answers from your records. It cannot change anything.",
  },
];

export function Reasons() {
  return (
    <section className="bg-selected py-14 text-selected-ink lg:py-20">
      <div className="mx-auto max-w-290 px-4 lg:px-10">
        <h2 className="mb-8 font-serif text-3xl font-semibold">
          Made for counselors with little time
        </h2>
        <ul className="grid gap-7 lg:grid-cols-3 lg:gap-12">
          {reasons.map(({ title, text }) => (
            <li key={title} className="border-t border-brand/25 pt-5">
              <h3 className="mb-1 font-serif text-xl font-semibold">{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
