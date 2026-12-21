import { BeforeAfter } from "@/components/before-after";

export interface BeforeAfterItem {
  before: string;
  after: string;
  caption: string;
}

export const beforeAfterItems: BeforeAfterItem[] = [
  {
    before: "/gallery/shrub-trim-before.jpg",
    after: "/gallery/shrub-trim-after.jpg",
    caption: "Shrub trimming & shaping",
  },
  {
    before: "/gallery/mulch-bed-before.jpg",
    after: "/gallery/mulch-bed-after.jpg",
    caption: "Utility bed cleanup & mulching",
  },
];

export function Gallery() {
  return (
    <section id="gallery" className="bg-brand-ink px-5 py-20 text-white sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-serif text-5xl font-extrabold sm:text-7xl">Before &amp; after</h2>
        <p className="mt-3 text-white/75">Real jobs. Drag to compare.</p>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {beforeAfterItems.map((item) => (
            <BeforeAfter key={item.caption} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
