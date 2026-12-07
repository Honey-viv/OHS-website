import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { useState } from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import type { ProjectCategory, ShowcaseProject } from '../data/siteData';
import { getLocalizedShowcaseProjects } from '../i18n/contentTranslations';
import { useLanguage } from '../i18n/LanguageContext';
import {
  filterShowcaseProjects,
  PROJECT_CATEGORIES,
} from '../utils/showcaseAndForm';

interface ProjectsPageProps {
  onRequestService: (serviceIdOrTitle: string) => void;
}

export function ProjectsPage({ onRequestService }: ProjectsPageProps) {
  const { language, t } = useLanguage();
  const projects = getLocalizedShowcaseProjects(language);
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>('All');
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  const visibleProjects = filterShowcaseProjects(projects, selectedCategory);
  const activeProject =
    activeProjectId !== null
      ? projects.find((project) => project.id === activeProjectId) ?? null
      : null;

  return (
    <div className="pb-20">
      {/* Header */}
      <section className="border-b border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#0E1C22] transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
          <p className="font-mono text-xs font-medium text-left text-[#9E747E] dark:text-[#D6AEB6]">
            {t.projects.eyebrow}
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#0F242C] dark:text-[#F1F6F8] max-w-3xl">
            {t.projects.heading}
          </h1>
          <p className="mt-4 text-base text-[#4A626D] dark:text-[#A5BBC6] max-w-2xl">
            {t.projects.intro}
          </p>

          {/* Interactive Filter Bar */}
          <div
            role="tablist"
            aria-label={t.projects.filterAria}
            className="mt-8 inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-[#DDE6EA] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#112026] p-1.5"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              const count = filterShowcaseProjects(projects, category).length;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#166880] text-white shadow-xs'
                      : 'text-[#4A626D] dark:text-[#A5BBC6] hover:text-[#0F242C] dark:hover:text-white hover:bg-[#EEF5F7] dark:hover:bg-[#182C34]'
                  }`}
                >
                  {t.projects.categoryLabels[category]}{' '}
                  <span
                    className={`ml-1 font-mono text-[11px] tabular-nums ${
                      isSelected ? 'text-white/90' : 'text-[#9E747E] dark:text-[#D6AEB6]'
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10">
        <div
          data-testid="projects-grid"
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleProjects.map((project, idx) => (
            <ScrollReveal
              key={`${selectedCategory}-${project.id}`}
              index={idx}
              className="h-full"
            >
              <article className="group h-full rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:border-[#166880]/60 dark:hover:border-[#2C94B0]/60">
                {/* Bespoke Vector Thumbnail Preview */}
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#DDE6EA] dark:border-[#1E343D] bg-[#EEF5F7] dark:bg-[#0D1E25]">
                  <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105">
                    <ShowcaseVisual visualType={project.visualType} />
                  </div>
                </div>

                <div className="p-6 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#4A626D] dark:text-[#9AB1BC]">
                      <span className="font-medium text-[#166880] dark:text-[#6CC4DC]">
                        {t.projects.categoryLabels[project.category]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.subLabel}</span>
                    </div>

                    <h2 className="mt-2 font-display text-xl font-semibold text-[#0F242C] dark:text-[#F1F6F8]">
                      {project.title}
                    </h2>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#4A626D] dark:text-[#A5BBC6]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#DDE6EA] dark:border-[#1E343D] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveProjectId(project.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D5C75] dark:text-[#6CC4DC] hover:text-[#F27D16] dark:hover:text-[#F27D16] transition-colors whitespace-nowrap"
                    >
                      <span>{t.projects.viewDeliverables}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onRequestService(project.serviceId)}
                      className="text-xs font-semibold text-[#4A626D] dark:text-[#9AB1BC] hover:text-[#0F242C] dark:hover:text-white transition-colors whitespace-nowrap"
                    >
                      {t.projects.requestSimilar}
                    </button>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Project Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => setActiveProjectId(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-[#DDE6EA] dark:border-[#243E49] bg-white dark:bg-[#112026] overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/8] w-full border-b border-[#DDE6EA] dark:border-[#1E343D] bg-[#EEF5F7] dark:bg-[#0D1E25] relative">
              <ShowcaseVisual visualType={activeProject.visualType} />
              <button
                type="button"
                onClick={() => setActiveProjectId(null)}
                aria-label={t.projects.closeDetailsAria}
                className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/95 dark:bg-[#0B1519]/90 text-[#0F242C] dark:text-white border border-[#DDE6EA] dark:border-[#243E49] hover:border-[#F27D16]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A626D] dark:text-[#9AB1BC]">
                <span className="font-medium text-[#166880] dark:text-[#6CC4DC]">
                  {t.projects.categoryLabels[activeProject.category]}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeProject.subLabel}</span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-semibold text-[#0F242C] dark:text-[#F1F6F8]"
              >
                {activeProject.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#4A626D] dark:text-[#A5BBC6]">
                {activeProject.summary}
              </p>

              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-left text-[#0F242C] dark:text-[#F1F6F8]">
                  {t.projects.deliverablesHeading}
                </p>
                <ul className="mt-2.5 space-y-2">
                  {activeProject.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-[#3E5560] dark:text-[#B4C8D1]"
                    >
                      <CheckCircle2
                        className="h-4 w-4 mt-0.5 text-[#166880] dark:text-[#6CC4DC] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-5 rounded-lg bg-[#EEF5F7] dark:bg-[#0E1E25] px-4 py-3 text-xs leading-relaxed text-[#0D5C75] dark:text-[#A5D7E6]">
                <strong>{t.projects.outcomePrefix}</strong> {activeProject.outcome}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveProjectId(null)}
                  className="rounded-lg border border-[#DDE6EA] dark:border-[#284552] px-4 py-2.5 text-sm font-semibold text-[#0F242C] dark:text-[#F1F6F8] hover:border-[#166880]"
                >
                  {t.projects.close}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const serviceId = activeProject.serviceId;
                    setActiveProjectId(null);
                    onRequestService(serviceId);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F27D16] hover:bg-[#D96B0B] px-5 py-2.5 text-sm font-semibold text-white"
                >
                  <span>{t.projects.requestSimilarWork}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ShowcaseVisual({
  visualType,
}: {
  visualType: ShowcaseProject['visualType'];
}) {
  switch (visualType) {
    case 'solar-model':
      return (
        <svg viewBox="0 0 480 300" className="h-full w-full" fill="none">
          <rect width="480" height="300" className="fill-[#EBF4F6] dark:fill-[#10222A]" />
          <circle cx="385" cy="70" r="34" fill="#F27D16" fillOpacity="0.88" />
          {/* Baseboard */}
          <polygon points="72,226 240,174 408,226 240,276" fill="#0D5C75" />
          {/* Solar Panel */}
          <polygon points="135,194 215,168 242,202 162,228" fill="#166880" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="175" y1="181" x2="202" y2="215" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.6" />
          <line x1="148" y1="210" x2="228" y2="184" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.6" />
          {/* Wind Turbine */}
          <rect x="304" y="106" width="8" height="106" rx="4" fill="#FFFFFF" />
          <circle cx="308" cy="106" r="7" fill="#F27D16" />
          <path d="M308 106L278 72L286 68L308 106Z" fill="#166880" />
          <path d="M308 106L352 98L350 107L308 106Z" fill="#166880" />
          <path d="M308 106L294 148L286 144L308 106Z" fill="#9E747E" />
        </svg>
      );

    case 'biology-chart':
      return (
        <svg viewBox="0 0 480 300" className="h-full w-full" fill="none">
          <rect width="480" height="300" className="fill-[#EBF4F6] dark:fill-[#10222A]" />
          <rect x="74" y="34" width="332" height="232" rx="12" className="fill-white dark:fill-[#162C36] stroke-[#166880]/30" strokeWidth="2" />
          <rect x="96" y="54" width="144" height="12" rx="6" fill="#166880" />
          <circle cx="176" cy="166" r="58" fill="#D6AEB6" fillOpacity="0.45" stroke="#9E747E" strokeWidth="2.5" />
          <circle cx="176" cy="166" r="26" fill="#166880" />
          <circle cx="176" cy="166" r="10" fill="#F27D16" />
          {/* Callout lines */}
          <line x1="234" y1="142" x2="288" y2="120" stroke="#0D5C75" strokeWidth="2" />
          <line x1="234" y1="176" x2="288" y2="176" stroke="#0D5C75" strokeWidth="2" />
          <line x1="224" y1="204" x2="288" y2="222" stroke="#0D5C75" strokeWidth="2" />
          <rect x="294" y="112" width="84" height="14" rx="4" fill="#166880" fillOpacity="0.2" />
          <rect x="294" y="168" width="90" height="14" rx="4" fill="#F27D16" fillOpacity="0.25" />
          <rect x="294" y="214" width="76" height="14" rx="4" fill="#9E747E" fillOpacity="0.3" />
        </svg>
      );

    case 'commerce-report':
      return (
        <svg viewBox="0 0 480 300" className="h-full w-full" fill="none">
          <rect width="480" height="300" className="fill-[#EBF4F6] dark:fill-[#10222A]" />
          <rect x="64" y="42" width="190" height="216" rx="10" fill="#0D5C75" />
          <rect x="86" y="72" width="110" height="10" rx="5" fill="#FFFFFF" />
          <rect x="86" y="92" width="140" height="7" rx="3.5" fill="#D6AEB6" />
          <rect x="86" y="214" width="90" height="16" rx="5" fill="#F27D16" />
          {/* Companion Slide Deck */}
          <rect x="220" y="76" width="198" height="146" rx="10" className="fill-white dark:fill-[#162C36] stroke-[#166880]/35" strokeWidth="2" />
          <rect x="244" y="102" width="92" height="8" rx="4" fill="#166880" />
          <rect x="248" y="156" width="22" height="44" rx="4" fill="#D6AEB6" />
          <rect x="282" y="138" width="22" height="62" rx="4" fill="#166880" />
          <rect x="316" y="122" width="22" height="78" rx="4" fill="#F27D16" />
          <rect x="350" y="146" width="22" height="54" rx="4" fill="#0D5C75" />
        </svg>
      );

    case 'resume-suite':
      return (
        <svg viewBox="0 0 480 300" className="h-full w-full" fill="none">
          <rect width="480" height="300" className="fill-[#EBF4F6] dark:fill-[#10222A]" />
          <rect x="128" y="30" width="224" height="240" rx="12" className="fill-white dark:fill-[#162C36] stroke-[#166880]/30" strokeWidth="2" />
          <rect x="128" y="30" width="76" height="240" rx="12" fill="#166880" />
          <rect x="186" y="30" width="18" height="240" fill="#166880" />
          <circle cx="166" cy="78" r="18" fill="#D6AEB6" />
          <rect x="146" y="114" width="42" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.8" />
          <rect x="146" y="130" width="36" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.5" />
          <rect x="224" y="58" width="104" height="12" rx="6" fill="#0D5C75" />
          <rect x="224" y="80" width="68" height="7" rx="3.5" fill="#F27D16" />
          <rect x="224" y="112" width="106" height="7" rx="3.5" className="fill-[#0F242C]/20 dark:fill-white/25" />
          <rect x="224" y="128" width="92" height="7" rx="3.5" className="fill-[#0F242C]/15 dark:fill-white/20" />
          <rect x="224" y="158" width="106" height="7" rx="3.5" className="fill-[#0F242C]/20 dark:fill-white/25" />
          <rect x="224" y="174" width="84" height="7" rx="3.5" className="fill-[#0F242C]/15 dark:fill-white/20" />
          <rect x="224" y="210" width="100" height="32" rx="6" className="fill-[#EEF5F7] dark:fill-[#0F2028]" />
        </svg>
      );

    case 'portal-dossier':
      return (
        <svg viewBox="0 0 480 300" className="h-full w-full" fill="none">
          <rect width="480" height="300" className="fill-[#EBF4F6] dark:fill-[#10222A]" />
          <rect x="92" y="44" width="240" height="212" rx="12" className="fill-white dark:fill-[#162C36] stroke-[#166880]/30" strokeWidth="2" />
          <rect x="92" y="44" width="240" height="42" rx="12" fill="#0D5C75" />
          <rect x="116" y="60" width="120" height="10" rx="5" fill="#FFFFFF" />
          <rect x="116" y="108" width="184" height="9" rx="4.5" className="fill-[#166880]/25" />
          <rect x="116" y="130" width="150" height="8" rx="4" className="fill-[#0F242C]/15 dark:fill-white/20" />
          <rect x="116" y="152" width="166" height="8" rx="4" className="fill-[#0F242C]/15 dark:fill-white/20" />
          <rect x="116" y="188" width="110" height="36" rx="8" fill="#D6AEB6" fillOpacity="0.35" />
          {/* Approved Stamp */}
          <circle cx="348" cy="186" r="44" fill="#F27D16" />
          <path d="M331 186L343 198L367 174" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'ledger-pack':
      return (
        <svg viewBox="0 0 480 300" className="h-full w-full" fill="none">
          <rect width="480" height="300" className="fill-[#EBF4F6] dark:fill-[#10222A]" />
          <rect x="76" y="42" width="328" height="216" rx="12" className="fill-white dark:fill-[#162C36] stroke-[#166880]/30" strokeWidth="2" />
          <rect x="98" y="64" width="284" height="26" rx="6" fill="#166880" />
          <rect x="98" y="104" width="284" height="24" rx="5" className="fill-[#EEF5F7] dark:fill-[#0F2028]" />
          <rect x="98" y="138" width="284" height="24" rx="5" className="fill-[#EEF5F7] dark:fill-[#0F2028]" />
          <rect x="98" y="172" width="284" height="24" rx="5" className="fill-[#EEF5F7] dark:fill-[#0F2028]" />
          <rect x="98" y="210" width="166" height="26" rx="6" fill="#D6AEB6" fillOpacity="0.45" />
          <rect x="278" y="210" width="104" height="26" rx="6" fill="#F27D16" />
        </svg>
      );

    case 'career-roadmap':
      return (
        <svg viewBox="0 0 480 300" className="h-full w-full" fill="none">
          <rect width="480" height="300" className="fill-[#EBF4F6] dark:fill-[#10222A]" />
          <path d="M68 232C146 232 162 150 240 150C318 150 332 82 406 82" stroke="#166880" strokeWidth="5" strokeDasharray="8 8" strokeLinecap="round" />
          <circle cx="88" cy="232" r="14" fill="#166880" />
          <circle cx="240" cy="150" r="16" fill="#9E747E" />
          <circle cx="394" cy="82" r="22" fill="#F27D16" />
          <rect x="52" y="160" width="110" height="44" rx="8" className="fill-white dark:fill-[#162C36] stroke-[#166880]/30" strokeWidth="2" />
          <rect x="190" y="76" width="118" height="46" rx="8" className="fill-white dark:fill-[#162C36] stroke-[#9E747E]/40" strokeWidth="2" />
          <rect x="316" y="156" width="122" height="58" rx="10" fill="#0D5C75" />
          <rect x="334" y="176" width="84" height="8" rx="4" fill="#FFFFFF" />
          <rect x="334" y="192" width="60" height="6" rx="3" fill="#D6AEB6" />
        </svg>
      );

    case 'hindi-english-manuscript':
      return (
        <svg viewBox="0 0 480 300" className="h-full w-full" fill="none">
          <rect width="480" height="300" className="fill-[#EBF4F6] dark:fill-[#10222A]" />
          {/* Stacked Pages */}
          <rect x="116" y="48" width="224" height="212" rx="10" fill="#D6AEB6" fillOpacity="0.5" />
          <rect x="134" y="34" width="224" height="218" rx="10" className="fill-white dark:fill-[#162C36] stroke-[#166880]/35" strokeWidth="2" />
          <rect x="160" y="60" width="114" height="12" rx="6" fill="#166880" />
          <rect x="160" y="88" width="172" height="7" rx="3.5" className="fill-[#0F242C]/20 dark:fill-white/25" />
          <rect x="160" y="106" width="160" height="7" rx="3.5" className="fill-[#0F242C]/15 dark:fill-white/20" />
          <rect x="160" y="124" width="168" height="7" rx="3.5" className="fill-[#0F242C]/15 dark:fill-white/20" />
          <rect x="160" y="152" width="172" height="46" rx="6" className="fill-[#EEF5F7] dark:fill-[#0F2028]" />
          <rect x="272" y="216" width="60" height="12" rx="6" fill="#F27D16" />
        </svg>
      );
  }
}
