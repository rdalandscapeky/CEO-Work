const steps = [
  { title: "Tell us the job", text: "Pick your services and leave a number. Add photos if you have them." },
  { title: "Get your price", text: "Estimates are free. We confirm the final price on-site before any work begins." },
  { title: "We get it done", text: "No contract required. Pay by cash, check, or online." },
];

export function Steps() {
  return (
    <section aria-labelledby="steps-title" className="bg-brand-gold px-5 py-16 text-brand-ink sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 id="steps-title" className="font-serif text-5xl font-extrabold sm:text-6xl">How it works</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="reveal border-t-4 border-brand-ink pt-4">
              <span aria-hidden className="font-serif text-7xl font-extrabold">{i + 1}</span>
              <h3 className="font-serif text-3xl font-extrabold uppercase">{step.title}</h3>
              <p className="mt-2 font-medium">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
