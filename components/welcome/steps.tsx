const steps = [
  {
    color: "bg-[#f0733f]",
    title: "See who is first",
    text: "The most urgent student is on top, with the reason in plain words.",
  },
  {
    color: "bg-[#f2c71c]",
    title: "Act right there",
    text: "Write an email, tick off a task, log a session or add a note, then go to the next student.",
  },
  {
    color: "bg-[#6cc3d8]",
    title: "Leave with a clear list",
    text: "What you owe, who has no session booked and who to remind.",
  },
];

export function Steps() {
  return (
    <section className="border-y border-line bg-card py-14 lg:py-20">
      <div className="mx-auto max-w-290 px-4 lg:px-10">
        <h2 className="mb-8 font-serif text-3xl font-semibold">One review, three steps</h2>
        <ol className="grid gap-8 lg:grid-cols-3 lg:gap-12">
          {steps.map(({ color, title, text }, index) => (
            <li key={title}>
              <span
                aria-hidden
                className={`mb-3 grid size-8 place-items-center rounded-full font-semibold ${color}`}
              >
                {index + 1}
              </span>
              <h3 className="mb-1 font-serif text-xl font-semibold">{title}</h3>
              <p className="text-quiet">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
