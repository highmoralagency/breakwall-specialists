export function SiteFooter() {
  return (
    <footer className="flex flex-col gap-7 bg-navy-deep px-6 py-8 text-white md:px-[6vw]">
      <div className="flex flex-col justify-between gap-7 md:flex-row">
        <div className="flex flex-col gap-1.5">
          <strong className="font-display text-lg uppercase tracking-[0.06em]">
            Breakwall Specialist
          </strong>
          <span className="text-xs text-[#728b9a]">
            Your waterfront lifestyle professionals.
          </span>
        </div>
        <div className="flex flex-col gap-1.5 md:text-right">
          <a href="tel:+15199199057" className="font-display text-lg text-accent">
            (519) 919-9057
          </a>
          <span className="text-xs text-[#728b9a]">
            Windsor-Essex • Lake St. Clair
          </span>
        </div>
      </div>
      <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs text-[#728b9a] md:flex-row">
        <span>
          {'\u00A9'} {new Date().getFullYear()} Breakwall Specialist Inc.
        </span>
        <a
          href="/privacy-policy"
          target="_blank"
          rel="noopener noreferrer"
          className="py-2 underline underline-offset-4 transition-colors hover:text-white"
        >
          Privacy Policy
          <span className="sr-only"> (opens in a new window)</span>
        </a>
        <a
          href="https://highmoral.ca"
          target="_blank"
          rel="noopener noreferrer"
          className="py-2 transition-colors hover:text-white"
        >
          Website by <span className="font-semibold tracking-[0.06em]">HIGH MORAL</span>
          <span className="sr-only"> (opens in a new window)</span>
        </a>
      </div>
    </footer>
  )
}
