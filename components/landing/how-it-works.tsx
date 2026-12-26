const steps = [
  {
    number: "01",
    title: "Paste your long URL",
    copy: "Drop the destination into the dashboard form. Shrinked checks the URL and turns it into a short Link.",
  },
  {
    number: "02",
    title: "Shrink it",
    copy: "One click mints an 8-character shortcode. Copy the short Link or open it straight from your row.",
  },
  {
    number: "03",
    title: "Watch the Visitors",
    copy: "Every redirect records a Visitor for that Link — IP, device, referrer, first and last seen.",
  },
];

const splitLayout =
  "mx-4 grid grid-cols-1 gap-10 py-16 md:mx-auto md:max-w-2xl md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-12 md:py-20 xl:max-w-6xl";

export function HowItWorks() {
  return (
    <section className="border-border border-t" aria-labelledby="how-title">
      <div className={splitLayout}>
        <div className="flex flex-col gap-2">
          <h2
            id="how-title"
            className="font-heading text-2xl leading-8 font-semibold tracking-tight"
          >
            How it works.
          </h2>
          <p className="text-muted-foreground text-base">
            From a long URL to a Visitor ledger in three steps.
          </p>
        </div>

        <ol className="border-border border-t">
          {steps.map((step) => (
            <li
              key={step.number}
              className="border-border grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-4 border-b py-5"
            >
              <span className="text-muted-foreground pt-1 font-mono text-xs leading-none">
                {step.number}
              </span>
              <div>
                <h3 className="text-base leading-snug font-medium">
                  {step.title}
                </h3>
                <p className="text-muted-foreground mt-1.5 text-sm leading-[1.55]">
                  {step.copy}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
