import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-ink px-5 pb-10 pt-16 text-cream md:px-10">
      <div className="mx-auto max-w-7xl">
        <a
          href="#top"
          className="block font-display text-[clamp(3.5rem,16vw,14rem)] font-semibold leading-none tracking-tight"
        >
          {site.name}
          <span className="text-pink">.</span>
        </a>

        <div className="mt-10 flex flex-col gap-4 border-t border-cream/15 pt-6 text-sm text-cream/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. {site.role}.
          </p>
          <div className="flex flex-wrap gap-5">
            {site.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-pink"
              >
                {s.label}
              </a>
            ))}
          </div>
          <a href="#top" className="transition-colors hover:text-pink">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
