"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import {
  books,
  caseStudies,
  evidence,
  platforms,
  profile,
  timeline,
  toolkit,
  tracks,
  type Track
} from "@/data/profile";

function TextLink({
  href,
  children,
  className = "inline-flex min-h-10 items-center border-b border-ink text-sm font-semibold text-ink transition hover:text-teal focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-4"
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className={className}
    >
      {children}
    </a>
  );
}

function PathPanel({ track }: { track: Track }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
          {track.label}
        </p>
        <h3 className="mt-3 font-serif text-3xl leading-tight text-ink md:text-4xl">
          {track.headline}
        </h3>
        <p className="mt-5 max-w-2xl text-base leading-8 text-ink/75">
          {track.summary}
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-sm border border-ink/15 bg-white p-6 shadow-line">
          <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-teal">
            Evidence
          </h4>
          <ul className="mt-5 space-y-4 text-sm leading-6 text-ink/75">
            {track.outcomes.map((item) => (
              <li key={item} className="border-l-2 border-copper/70 pl-4">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-sm border border-ink/15 bg-ivory p-6 shadow-line">
          <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-teal">
            Services
          </h4>
          <ul className="mt-5 space-y-3 text-sm leading-6 text-ink/75">
            {track.services.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [activeTrack, setActiveTrack] = useState<Track["id"]>("public-health");
  const selectedTrack = useMemo(
    () => tracks.find((track) => track.id === activeTrack) ?? tracks[0],
    [activeTrack]
  );

  return (
    <main className="min-h-screen bg-paper text-ink">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-midnight/88 text-white backdrop-blur">
        <nav className="section-shell flex min-h-16 items-center justify-between gap-6">
          <a
            href="#top"
            className="text-sm font-semibold tracking-[0.18em] focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-4 focus:ring-offset-midnight"
          >
            DR. SAM
          </a>
          <div className="hidden items-center gap-6 text-sm text-white/80 md:flex">
            <a href="#tracks" className="hover:text-white">
              Tracks
            </a>
            <a href="#evidence" className="hover:text-white">
              Evidence
            </a>
            <a href="#platforms" className="hover:text-white">
              Platforms
            </a>
            <a href="#books" className="hover:text-white">
              Books
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
          </div>
          <a
            href="#work"
            className="inline-flex min-h-10 items-center border border-white/25 px-4 text-sm font-semibold text-white transition hover:border-copper hover:bg-copper focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-4 focus:ring-offset-midnight"
          >
            Explore my work
          </a>
        </nav>
      </header>

      <section
        id="top"
        className="relative min-h-[92vh] overflow-hidden bg-midnight pt-16 text-white"
      >
        <Image
          src="/images/sam-onwubiko.jpg"
          alt="Portrait of Dr. Samuel I. Onwubiko"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[62%_34%] opacity-55 md:object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,19,32,0.95)_0%,rgba(11,19,32,0.78)_44%,rgba(11,19,32,0.18)_100%)]" />
        <div className="section-shell relative flex min-h-[calc(92vh-4rem)] items-end pb-14 pt-24 md:pb-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-copper">
              {profile.credentials}
            </p>
            <h1 className="mt-5 font-serif text-5xl leading-[0.98] tracking-normal text-white md:text-7xl">
              {profile.hero}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/82">
              {profile.bio}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#work"
                className="inline-flex min-h-12 items-center bg-copper px-6 text-sm font-bold text-white transition hover:bg-white hover:text-midnight focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-4 focus:ring-offset-midnight"
              >
                Explore my work
              </a>
              <a
                href={profile.cv}
                className="inline-flex min-h-12 items-center border border-white/35 px-6 text-sm font-bold text-white transition hover:border-white hover:bg-white hover:text-midnight focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-4 focus:ring-offset-midnight"
              >
                Download CV
              </a>
            </div>
            <dl className="mt-10 grid max-w-3xl grid-cols-2 gap-px overflow-hidden border border-white/20 bg-white/20 text-white md:grid-cols-4">
              {[
                ["$1M", "annual savings"],
                ["35", "hospitals"],
                ["20,670", "patients reached"],
                ["220", "pharmacies studied"]
              ].map(([value, label]) => (
                <div key={label} className="bg-midnight/68 p-4">
                  <dt className="font-serif text-3xl">{value}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-[0.15em] text-white/70">
                    {label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="tracks" className="bg-paper py-20 md:py-24">
        <div className="section-shell">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.2fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
                Choose your path
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-tight text-ink md:text-5xl">
                Two tracks. One body of work.
              </h2>
            </div>
            <p className="max-w-3xl text-base leading-8 text-ink/72">
              The public health track helps organizations evaluate programs,
              costs, outcomes, and impact. The financial literacy track helps
              people understand economic stability as a practical part of health
              and protection.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3 border-y border-ink/10 py-4">
            {tracks.map((track) => (
              <button
                key={track.id}
                type="button"
                onClick={() => setActiveTrack(track.id)}
                className={`min-h-12 px-5 text-left text-sm font-bold transition focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-4 ${
                  activeTrack === track.id
                    ? "bg-ink text-white"
                    : "border border-ink/15 bg-white text-ink hover:border-teal hover:text-teal"
                }`}
              >
                {track.label}
              </button>
            ))}
          </div>
          <div className="mt-10">
            <PathPanel track={selectedTrack} />
          </div>
        </div>
      </section>

      <section id="evidence" className="bg-ivory py-20 md:py-24">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[0.62fr_1.38fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
                Proof, not promises
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-tight text-ink md:text-5xl">
                Evidence tied to roles, projects, and deliverables.
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {evidence.map((item) => (
                <article
                  key={item.label}
                  className="border border-ink/12 bg-white p-6 shadow-line"
                >
                  <h3 className="text-lg font-bold text-ink">{item.label}</h3>
                  <p className="mt-3 text-sm leading-7 text-ink/72">
                    {item.proof}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="bg-paper py-20 md:py-24">
        <div className="section-shell">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
              Case studies
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-ink md:text-5xl">
              Serious problems, practical evidence, clearer decisions.
            </h2>
          </div>
          <div className="mt-12 space-y-5">
            {caseStudies.map((study, index) => (
              <article
                key={study.title}
                className="grid gap-6 border-t border-ink/14 pt-6 md:grid-cols-[0.4fr_1fr]"
              >
                <div>
                  <p className="font-serif text-5xl text-copper">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 max-w-sm text-xl font-bold leading-7 text-ink">
                    {study.url ? (
                      <TextLink
                        href={study.url}
                        className="inline border-b border-copper/70 transition hover:text-teal focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-4"
                      >
                        {study.title}
                      </TextLink>
                    ) : (
                      study.title
                    )}
                  </h3>
                </div>
                <div className="grid gap-4 text-sm leading-7 text-ink/74 md:grid-cols-2">
                  <p>
                    <strong className="text-ink">Context:</strong>{" "}
                    {study.context}
                  </p>
                  <p>
                    <strong className="text-ink">Method:</strong>{" "}
                    {study.method}
                  </p>
                  <p>
                    <strong className="text-ink">Evidence:</strong>{" "}
                    {study.evidence}
                  </p>
                  <p>
                    <strong className="text-ink">Outcome:</strong>{" "}
                    {study.outcome}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-midnight py-20 text-white md:py-24">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
                Impact timeline
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
                Eight-plus years of public health evidence.
              </h2>
              <p className="mt-5 text-base leading-8 text-white/72">
                The story is not only the titles. It is the movement from
                implementation data to cost savings, evaluation, dashboards,
                grants, dissemination, and decision support.
              </p>
            </div>
            <ol className="space-y-5">
              {timeline.map((item) => (
                <li
                  key={item.years}
                  className="grid gap-4 border-l border-white/18 pl-5 md:grid-cols-[0.24fr_1fr]"
                >
                  <span className="text-sm font-semibold text-copper">
                    {item.years}
                  </span>
                  <div>
                    <h3 className="font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-white/68">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="platforms" className="bg-paper py-20 md:py-24">
        <div className="section-shell">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
                Platform directory
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-tight text-ink md:text-5xl">
                Places where the work can live, teach, and scale.
              </h2>
            </div>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {platforms.map((platform) => (
              <article
                key={platform.name}
                className="border border-ink/12 bg-white p-6 shadow-line"
              >
                <div>
                  <h3 className="max-w-md text-xl font-bold leading-7 text-ink">
                    {platform.name}
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-7 text-ink/72">
                  {platform.description}
                </p>
                {platform.links ? (
                  <div className="mt-5 border-l-2 border-copper/70 pl-4">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal">
                      Featured links
                    </p>
                    <ul className="mt-3 space-y-2">
                      {platform.links.map((link) => (
                        <li key={link.url}>
                          <TextLink href={link.url}>{link.label}</TextLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                <dl className="mt-6 grid gap-4 border-t border-ink/10 pt-5 text-sm leading-6">
                  <div>
                    <dt className="font-bold text-teal">Audience</dt>
                    <dd className="mt-1 text-ink/72">{platform.audience}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-teal">Impact</dt>
                    <dd className="mt-1 text-ink/72">{platform.impact}</dd>
                  </div>
                </dl>
                {platform.url !== "#" ? (
                  <div className="mt-5">
                    <TextLink href={platform.url}>Visit platform</TextLink>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="books" className="bg-ivory py-20 md:py-24">
        <div className="section-shell">
          <div className="max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
              The Hidden Secrets in a Life Insurance Policy
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-ink md:text-5xl">
              A financial literacy series built around protection, prudence, and
              generational stability.
            </h2>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden border border-ink/12 bg-ink/12 md:grid-cols-2 lg:grid-cols-3">
            {books.map((book) => (
              <a
                key={book.series}
                href={book.url}
                target="_blank"
                rel="noreferrer"
                className="block bg-white p-6 transition hover:bg-paper focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-4"
              >
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-copper">
                  {book.series}
                </p>
                <h3 className="mt-3 text-lg font-bold leading-7 text-ink">
                  {book.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-ink/72">
                  {book.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-24">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
                Decision toolkit
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-tight text-ink md:text-5xl">
                The methods behind the profile.
              </h2>
              <p className="mt-5 text-base leading-8 text-ink/72">
                The toolkit is designed to make evaluation practical, visual,
                and useful: the kind of evidence that improves programs,
                justifies funding, and supports smarter planning decisions.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {toolkit.map((item) => (
                <div
                  key={item}
                  className="flex min-h-20 items-center border border-ink/12 bg-white px-5 text-sm font-semibold leading-6 text-ink shadow-line"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-midnight py-20 text-white md:py-24">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.72fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
                Downloads and contact
              </p>
              <h2 className="mt-4 max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
                Start with the evidence. Then let’s talk about the decision.
              </h2>
            </div>
            <div className="space-y-4">
              <a
                href={profile.cv}
                className="flex min-h-14 items-center justify-between border border-white/20 px-5 text-sm font-bold transition hover:border-copper hover:bg-copper focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-4 focus:ring-offset-midnight"
              >
                Download CV <span aria-hidden="true">PDF</span>
              </a>
              <a
                href={profile.portfolio}
                className="flex min-h-14 items-center justify-between border border-white/20 px-5 text-sm font-bold transition hover:border-copper hover:bg-copper focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-4 focus:ring-offset-midnight"
              >
                Download Health Economics Portfolio <span aria-hidden="true">PDF</span>
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="flex min-h-14 items-center justify-between bg-white px-5 text-sm font-bold text-midnight transition hover:bg-copper hover:text-white focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-4 focus:ring-offset-midnight"
              >
                Email Dr. Sam <span aria-hidden="true">{profile.email}</span>
              </a>
              <a
                href={profile.linkedin}
                className="flex min-h-14 items-center justify-between border border-white/20 px-5 text-sm font-bold transition hover:border-white hover:bg-white hover:text-midnight focus:outline-none focus:ring-2 focus:ring-copper focus:ring-offset-4 focus:ring-offset-midnight"
              >
                LinkedIn <span aria-hidden="true">Open profile</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
