type JoinData = {
  joinHeadline?: string;
  joinBody?: string;
  footerCopyright?: string;
  footerSocialInstagram?: string;
  footerSocialTiktok?: string;
  footerSocialYoutube?: string;
  footerSocialPinterest?: string;
};

export function JoinAndFooter({ settings }: { settings?: JoinData }) {
  return (
    <>
      <section id="join" className="border-t border-white/10 px-6 py-28 text-center">
        <p className="eyebrow">Join The Movement</p>
        <h2 className="mx-auto mt-5 max-w-3xl text-6xl font-bold leading-none md:text-8xl">
          {settings?.joinHeadline ?? 'Become a patient.'}
        </h2>
        <p className="mx-auto mt-7 max-w-2xl text-white/60">
          {settings?.joinBody ?? 'Create an account to access early drops, archived patient files, exclusive journal entries, and future collaborations.'}
        </p>
        <form
          className="mx-auto mt-10 flex max-w-xl flex-col gap-4 sm:flex-row"
          action="/api/subscribe"
          method="post"
        >
          <input
            type="email"
            name="email"
            required
            className="flex-1 rounded-full border border-white/10 bg-white/[0.04] px-6 py-4 outline-none transition focus:border-accent"
            placeholder="Enter your email"
          />
          <button
            type="submit"
            className="rounded-full bg-accent px-8 py-4 font-bold text-black transition hover:bg-accent-soft"
          >
            Create Profile
          </button>
        </form>
      </section>

      <footer className="border-t border-white/10 px-6 py-9 text-xs uppercase tracking-[0.28em] text-white/45">
        <div className="mx-auto flex max-w-[1500px] flex-col justify-between gap-5 md:flex-row">
          <span>{settings?.footerCopyright ?? 'ROWMAN © 2026'}</span>
          <div className="flex gap-6">
            {settings?.footerSocialInstagram && <a href={settings.footerSocialInstagram} className="hover:text-accent-soft">Instagram</a>}
            {settings?.footerSocialTiktok && <a href={settings.footerSocialTiktok} className="hover:text-accent-soft">TikTok</a>}
            {settings?.footerSocialYoutube && <a href={settings.footerSocialYoutube} className="hover:text-accent-soft">YouTube</a>}
            {settings?.footerSocialPinterest && <a href={settings.footerSocialPinterest} className="hover:text-accent-soft">Pinterest</a>}
          </div>
        </div>
      </footer>
    </>
  );
}
