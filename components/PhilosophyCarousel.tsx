'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

type Slide = {
  _id?: string;
  eyebrow?: string;
  title?: string;
  body?: string;
  cardLabel?: string;
  cardHeadline?: string;
  cardBody?: string;
};

export function PhilosophyCarousel({ slides, title }: { slides?: Slide[]; title?: string }) {
  const [slide, setSlide] = useState(0);
  const list: Slide[] = slides && slides.length > 0 ? slides : DEFAULT_SLIDES;
  const current = list[slide] ?? list[0];

  return (
    <section id="philosophy" className="border-t border-white/10 px-6 py-28">
      <div className="mx-auto max-w-[1500px]">
        <p className="eyebrow">Interactive Experience</p>
        <h2 className="mt-4 text-6xl font-bold">{title ?? 'Philosophy & Ethos'}</h2>

        <div className="mt-14 grid gap-10 rounded-[3rem] border border-white/10 bg-white/[0.035] p-8 lg:grid-cols-2 lg:p-14">
          <div>
            <p className="eyebrow">{current.eyebrow}</p>
            <h3 className="mt-6 max-w-xl text-5xl font-bold leading-tight">{current.title}</h3>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/60">{current.body}</p>

            <div className="mt-10 flex gap-3">
              {list.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSlide(i)}
                  aria-label={`Open philosophy slide ${i + 1}`}
                  className={`h-3 w-12 rounded-full transition ${
                    slide === i ? 'bg-accent' : 'bg-white/15 hover:bg-white/30'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="relative grid min-h-[430px] place-items-center overflow-hidden rounded-[2rem] border border-white/10 bg-black">
            <div className="absolute h-80 w-80 rounded-full bg-accent/20 blur-3xl" />
            <motion.div
              key={slide}
              initial={{ rotateZ: -12, opacity: 0 }}
              animate={{ rotateY: slide * 18 - 12, rotateZ: -6 + slide * 4, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 90, damping: 16 }}
              className="relative h-72 w-56 rounded-[2rem] border border-accent/60 bg-black/70 p-7 shadow-[0_0_80px_rgba(217,70,239,.25)]"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-accent-soft">{current.cardLabel}</p>
              <h4 className="mt-5 text-3xl font-bold">{current.cardHeadline}</h4>
              <p className="mt-5 text-sm leading-6 text-white/55">{current.cardBody}</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Fallback slides used until Sanity content is published
const DEFAULT_SLIDES: Slide[] = [
  {
    eyebrow: 'Slide 01 — Philosophy',
    title: 'Clothes that carry meaning.',
    body: 'ROWMAN exists at the intersection of fashion, spirituality, identity, and human resilience.',
    cardLabel: 'Philosophy',
    cardHeadline: 'Wear the change.',
    cardBody: 'Conscious materials. Symbolic code. Movement archive.',
  },
  {
    eyebrow: 'Slide 02 — Ethos',
    title: 'The code behind the garment.',
    body: 'Conscious production, genderless design, symbolic details, and purposeful materials.',
    cardLabel: 'Ethos',
    cardHeadline: 'Made with intention.',
    cardBody: 'Every stitch documents survival.',
  },
  {
    eyebrow: 'Slide 03 — The Patient',
    title: 'Membership as mythology.',
    body: 'Patients receive early drops, archived files, journal access, and movement updates.',
    cardLabel: 'Patient ID',
    cardHeadline: 'You are a patient.',
    cardBody: 'A signed prescription. Issued.',
  },
];
