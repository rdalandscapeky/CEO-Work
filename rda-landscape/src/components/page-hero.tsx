export function PageHero({ title, intro, children }: { title: string; intro: string; children?: React.ReactNode }) {
  return (
    <header className="stripes bg-brand-ink px-5 py-20 text-white sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="rise max-w-3xl font-serif text-6xl font-extrabold sm:text-8xl">{title}</h1>
        <p className="mt-5 max-w-xl text-lg text-white/85">{intro}</p>
        {children}
      </div>
    </header>
  );
}
