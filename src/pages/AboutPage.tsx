import { ArrowRight, CheckCircle2, Quote } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { TeamAvatar } from '../components/TeamAvatar';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  getLocalizedCoreValues,
  getLocalizedTeamMembers,
} from '../i18n/contentTranslations';
import { useLanguage } from '../i18n/LanguageContext';
import type { PageId } from '../utils/navigation';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const { language, t } = useLanguage();
  const teamMembers = getLocalizedTeamMembers(language);
  const coreValues = getLocalizedCoreValues(language);

  return (
    <div className="space-y-16 pb-20">
      {/* Page Header */}
      <section className="border-b border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#0E1C22]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <p className="font-mono text-xs font-medium text-left text-[#9E747E] dark:text-[#D6AEB6]">
            {t.about.eyebrow}
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#0F242C] dark:text-[#F1F6F8] max-w-3xl">
            {t.about.heading}
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#4A626D] dark:text-[#A5BBC6] max-w-2xl">
            {t.about.intro}
          </p>
        </div>
      </section>

      {/* Mission & What Sets Us Apart */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-2xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-7 sm:p-9">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F242C] dark:text-[#F1F6F8]">
              {t.about.missionHeading}
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4A626D] dark:text-[#A5BBC6]">
              {t.about.missionP1}
            </p>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4A626D] dark:text-[#A5BBC6]">
              {t.about.missionP2Before}
              <strong className="text-[#0F242C] dark:text-[#F1F6F8]">
                {t.about.missionP2Brand}
              </strong>
              {t.about.missionP2After}
            </p>

            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#0F242C] dark:text-[#E2EDF2]">
              {t.about.missionBullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2">
                  <CheckCircle2
                    className="h-4 w-4 mt-0.5 text-[#166880] dark:text-[#6CC4DC] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[#166880]/25 bg-[#0D5C75] text-white p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs text-left text-[#D6AEB6]">
                {SITE_CONFIG.supportMotif}
              </p>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl font-semibold">
                {t.about.whyNameHeading}
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/85">
                {t.about.whyNameBody}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex items-center justify-between text-xs font-mono text-white/80">
              <span>{t.about.proprietorLabel}</span>
              <span className="font-semibold text-white">
                {t.brand.ownerName}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Founder's Message Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="group rounded-2xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] overflow-hidden transition-all duration-300 hover:shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Founder Portrait Slot */}
              <div className="lg:col-span-4 bg-[#EEF5F7] dark:bg-[#0D1C22] border-b lg:border-b-0 lg:border-r border-[#DDE6EA] dark:border-[#1E343D] p-8 flex flex-col items-center justify-center text-center">
                <TeamAvatar
                  src={SITE_CONFIG.founderPhotoUrl}
                  alt={`${t.brand.ownerName} — ${t.brand.ownerTitle}, ${t.brand.companyName}`}
                  initials="SJ"
                  imageClassName="object-cover object-center"
                  accentVariant="teal"
                  sizeClassName="w-52 sm:w-56"
                  shape="rounded"
                />

                <h3 className="mt-5 font-display text-2xl font-semibold text-[#0F242C] dark:text-[#F1F6F8]">
                  {t.brand.ownerName}
                </h3>
                <p className="mt-1 text-sm text-center text-[#166880] dark:text-[#6CC4DC] font-semibold">
                  {t.brand.ownerTitle}
                </p>
                <p className="mt-1 text-xs font-mono text-center text-[#9E747E] dark:text-[#D6AEB6]">
                  {t.brand.companyName}
                </p>
              </div>

              {/* Founder Message & Bio */}
              <div className="lg:col-span-8 p-7 sm:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-xs font-mono text-[#9E747E] dark:text-[#D6AEB6]">
                  <Quote className="h-4 w-4 text-[#F27D16]" aria-hidden="true" />
                  <span>{t.about.founderEyebrow}</span>
                </div>

                <h2 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-[#0F242C] dark:text-[#F1F6F8]">
                  {t.about.founderQuote}
                </h2>

                <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-[#4A626D] dark:text-[#A5BBC6]">
                  <p>{t.about.founderP1}</p>
                  <p>{t.about.founderP2}</p>
                  <p>
                    {t.about.founderP3Before}
                    <strong className="text-[#0F242C] dark:text-[#F1F6F8]">
                      {t.about.founderP3Highlight}
                    </strong>
                    {t.about.founderP3After}
                  </p>
                </div>

                <div className="mt-7 pt-6 border-t border-[#DDE6EA] dark:border-[#1E343D] flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-display text-lg font-semibold text-left text-[#0F242C] dark:text-[#F1F6F8]">
                      {t.brand.ownerName}
                    </p>
                    <p className="text-xs text-left text-[#4A626D] dark:text-[#9AB1BC]">
                      {t.brand.ownerTitle} · {t.brand.companyName}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#F27D16] hover:bg-[#D96B0B] px-5 py-2.5 text-sm font-semibold text-white transition-colors whitespace-nowrap"
                  >
                    <span>{t.about.connectWithUs}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Meet Our Team Section */}
      <section
        aria-labelledby="meet-our-team-heading"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-left text-[#9E747E] dark:text-[#D6AEB6]">
            {t.about.teamEyebrow}
          </p>
          <h2
            id="meet-our-team-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F242C] dark:text-[#F1F6F8]"
          >
            {t.about.teamHeading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4A626D] dark:text-[#A5BBC6]">
            {t.about.teamIntro}
          </p>
        </div>

        {/* Lead Card: Manager — Mr. Vivaan Rekha */}
        {teamMembers.filter((m) => m.isLead).map((lead) => (
          <ScrollReveal key={lead.id} index={0}>
            <article className="group mt-8 rounded-2xl border border-[#166880]/35 dark:border-[#2C94B0]/40 bg-white dark:bg-[#112026] p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:border-[#166880]/70 dark:hover:border-[#2C94B0]/70">
              <TeamAvatar
                src={lead.photoUrl}
                alt={`${lead.name} — ${lead.role}, ${t.brand.companyName}`}
                initials={lead.initials}
                imageClassName={lead.imageClassName}
                accentVariant={lead.accentVariant}
                sizeClassName="w-36 sm:w-40"
                shape="rounded"
              />
              <div className="text-center sm:text-left flex-1 flex flex-col justify-center">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs font-mono">
                  <span className="font-semibold text-[#F27D16]">
                    {lead.role}
                  </span>
                  <span aria-hidden="true" className="text-[#9E747E]">
                    ·
                  </span>
                  <span className="text-[#4A626D] dark:text-[#9AB1BC]">
                    {t.about.operationsLeadLabel}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#0F242C] dark:text-[#F1F6F8]">
                  {lead.name}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4A626D] dark:text-[#A5BBC6] max-w-2xl">
                  {lead.focus}
                </p>
              </div>
            </article>
          </ScrollReveal>
        ))}

        {/* Co-ordinators Grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.filter((m) => !m.isLead).map((member, idx) => (
            <ScrollReveal key={member.id} index={idx + 1} className="h-full">
              <article className="group h-full rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-6 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:border-[#166880]/55 dark:hover:border-[#2C94B0]/55">
                <TeamAvatar
                  src={member.photoUrl}
                  alt={`${member.name} — ${member.role}, ${t.brand.companyName}`}
                  initials={member.initials}
                  imageClassName={member.imageClassName}
                  accentVariant={member.accentVariant}
                  sizeClassName="w-32"
                  shape="circle"
                />
                <h3 className="mt-5 font-display text-xl font-semibold text-[#0F242C] dark:text-[#F1F6F8]">
                  {member.name}
                </h3>
                <p className="mt-1 font-mono text-xs font-semibold text-center text-[#166880] dark:text-[#6CC4DC]">
                  {member.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4A626D] dark:text-[#A5BBC6]">
                  {member.focus}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Core Values Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-left text-[#9E747E] dark:text-[#D6AEB6]">
            {t.about.valuesEyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0F242C] dark:text-[#F1F6F8]">
            {t.about.valuesHeading}
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {coreValues.map((val, idx) => (
            <ScrollReveal key={val.number} index={idx} className="h-full">
              <div className="h-full rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md">
                <span className="font-mono text-xs font-semibold text-[#F27D16] tabular-nums">
                  {val.number}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#0F242C] dark:text-[#F1F6F8]">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A626D] dark:text-[#A5BBC6]">
                  {val.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
