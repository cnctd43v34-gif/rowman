import Image from 'next/image';
import { urlFor } from '@/lib/sanity';

type JournalEntry = {
  _id: string;
  title: string;
  slug?: { current: string };
  excerpt?: string;
  coverImage?: any;
  publishedAt?: string;
};

type PatientFile = {
  _id: string;
  caseNumber?: string;
  title: string;
  images?: any[];
  collection?: string;
};

type Settings = {
  footerSocialInstagram?: string;
  footerSocialTiktok?: string;
  footerSocialYoutube?: string;
  footerSocialPinterest?: string;
};

export function JournalAndFiles({
  journal,
  patientFiles,
  settings,
}: {
  journal: JournalEntry[];
  patientFiles: PatientFile[];
  settings?: Settings;
}) {
  return (
    <section id="journal" className="border-t border-white/10 px-6 py-28">
      <div className="mx-auto grid max-w-[1500px] gap-7 lg:grid-cols-[.9fr_1.1fr]">

        {/* Journal */}
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-7 backdrop-blur-2xl">
          <p className="eyebrow">Journal</p>
          <h2 className="mt-4 text-5xl font-bold">Stories of purpose.</h2>
          {journal.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-dashed border-white/15 p-8 text-center text-white/50">
              Publish journal entries in Sanity to see them here.
            </div>
          ) : (
            journal.map((entry) => (
              <a
                key={entry._id}
                href={entry.slug ? `/journal/${entry.slug.current}` : '#'}
                className="mt-7 block border-t border-white/10 pt-5 transition hover:text-accent-soft"
              >
                <h4 className="text-xl">{entry.title}</h4>
                {entry.excerpt && <p className="mt-2 text-white/50">{entry.excerpt}</p>}
              </a>
            ))
          )}
        </div>

        {/* Right column */}
        <div id="files" className="grid gap-7 md:grid-cols-2">

          {/* Lookbook / Social */}
          <div className="rounded-[2rem] border border-accent/30 bg-accent/10 p-7 backdrop-blur-2xl">
            <p className="eyebrow">Lookbook / Social</p>
            <h3 className="mt-4 text-4xl font-bold">All channels.</h3>
            <div className="mt-8 flex flex-wrap gap-4 text-sm uppercase tracking-[0.18em] text-white/70">
              {settings?.footerSocialInstagram && <a href={settings.footerSocialInstagram} className="hover:text-accent-soft">Instagram</a>}
              {settings?.footerSocialTiktok && <a href={settings.footerSocialTiktok} className="hover:text-accent-soft">TikTok</a>}
              {settings?.footerSocialYoutube && <a href={settings.footerSocialYoutube} className="hover:text-accent-soft">YouTube</a>}
              {settings?.footerSocialPinterest && <a href={settings.footerSocialPinterest} className="hover:text-accent-soft">Pinterest</a>}
              {!settings?.footerSocialInstagram &&
                !settings?.footerSocialTiktok &&
                !settings?.footerSocialYoutube &&
                !settings?.footerSocialPinterest && (
                  <span className="text-white/40 normal-case tracking-normal">
                    Add social URLs in Sanity → Site Settings
                  </span>
                )}
            </div>
          </div>

          {/* Patient Files */}
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-7 backdrop-blur-2xl">
            <p className="eyebrow">Patient Files</p>
            <h3 className="mt-4 text-4xl font-bold">Archive system.</h3>
            <p className="mt-5 inline-block rounded-full border border-red-400/40 bg-red-500/10 px-3 py-1 text-xs text-red-200">
              CAUTION — YOU ARE VIOLATING HIPAA
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {patientFiles.length === 0 ? (
                <div className="col-span-2 rounded-xl border border-dashed border-white/15 p-6 text-center text-sm text-white/50">
                  Add patient files in Sanity
                </div>
              ) : (
                patientFiles.slice(0, 4).map((file) => {
                  const cover = file.images?.[0];
                  return (
                    <div key={file._id} className="aspect-square overflow-hidden rounded-2xl border border-white/10 bg-black/40">
                      {cover && (
                        <Image
                          src={urlFor(cover).width(400).height(400).url()}
                          alt={file.title}
                          width={400}
                          height={400}
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
