import { ArrowDown, Download } from "lucide-react";
import { cvUrl } from "../data/links";

const actionClass =
  "inline-flex min-h-11 items-center gap-2 border border-ink px-3 font-sans text-[0.62rem] uppercase tracking-[0.18rem] transition-colors hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

export function About() {
  return (
    <section
      id="about"
      className="grid grid-cols-1 items-start gap-5 px-4 py-5 text-left md:grid-cols-[minmax(0,1fr)_min(27vw,16rem)] md:gap-8 md:px-8 lg:gap-14"
    >
      <div>
        <h1 className="text-balance font-display text-[clamp(2rem,4vw,2.85rem)] leading-[1.08] tracking-[-0.06em]">
          Engineering, data and AI for better digital experiences.
        </h1>
        <p className="mt-3 text-[0.95rem] leading-relaxed">
          I’m an engineering graduate with experience building full-stack
          applications and generative AI tools. I enjoy understanding user
          needs, analysing data and turning practical problems into useful
          digital solutions. In February 2027, I’ll begin an MSc in
          International Marketing at ISC Paris to deepen my understanding of
          customers and business strategy. I want to bring these perspectives
          together to build digital products that meet user needs and deliver
          value for businesses.
        </p>
        <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-6 lg:border-t lg:border-ink/30 lg:pt-3">
          <div className="flex flex-wrap gap-3 lg:order-last lg:flex-col lg:[&>a]:justify-between">
            <a className={actionClass} href="#projects">
              View projects <ArrowDown size={15} aria-hidden="true" />
            </a>
            <a className={actionClass} href={cvUrl} download>
              Download CV <Download size={15} aria-hidden="true" />
            </a>
          </div>
          <div className="border-t border-ink/30 pt-3 text-sm lg:border-0 lg:pt-0 leading-relaxed">
            <p className="font-bold text-accent">
              Seeking a 12-month apprenticeship · January/February 2027 · Paris
            </p>
            <p className="text-muted">3 days in company / 2 days at school</p>
            <p className="mt-3 font-bold text-accent">
              Software engineering · CDI &amp; graduate programmes
            </p>
            <p className="text-muted">
              Open to discussing opportunities and start dates
            </p>
          </div>
        </div>
      </div>
      <figure className="about-portrait w-full max-w-64 justify-self-center">
        <img
          src="/images/portrait.PNG"
          alt="Supipi Amarajeeva"
          width={1086}
          height={1448}
        />
      </figure>
    </section>
  );
}
