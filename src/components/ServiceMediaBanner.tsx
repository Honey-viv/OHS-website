import { useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import type { ServiceId } from '../data/siteData';

interface ServiceMediaBannerProps {
  serviceId: ServiceId;
  gifPath: string;
  gifAlt: string;
  compact?: boolean;
  layout?: 'vertical' | 'horizontal';
}

/**
 * Displays the service's animated GIF (`assets/gifs/*.gif`) with `loading="lazy"`
 * once `SITE_CONFIG.useExternalGifs` is set to true, and seamlessly falls back
 * to a bespoke, animated brand-colored SVG/CSS graphic until the GIF files are added.
 */
export function ServiceMediaBanner({
  serviceId,
  gifPath,
  gifAlt,
  compact = false,
  layout = 'vertical',
}: ServiceMediaBannerProps) {
  const [gifError, setGifError] = useState(false);
  const showExternalGif = SITE_CONFIG.useExternalGifs && !gifError;

  const containerClass =
    layout === 'horizontal'
      ? 'relative aspect-video md:aspect-auto md:h-full md:min-h-[320px] w-full rounded-t-2xl md:rounded-t-none md:rounded-l-2xl overflow-hidden border-b md:border-b-0 md:border-r border-[#DDE6EA] dark:border-[#1E343D] bg-[#EEF5F7] dark:bg-[#0E1E25]'
      : `relative aspect-video w-full rounded-t-xl overflow-hidden border-b border-[#DDE6EA] dark:border-[#1E343D] bg-[#EEF5F7] dark:bg-[#0E1E25] ${
          compact ? '' : 'max-h-[340px]'
        }`;

  return (
    <div className={containerClass}>
      {showExternalGif ? (
        <img
          src={gifPath}
          alt={gifAlt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setGifError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      ) : (
        <div
          role="img"
          aria-label={gifAlt}
          className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105"
        >
          <AnimatedServiceSvg serviceId={serviceId} />
        </div>
      )}
    </div>
  );
}

function AnimatedServiceSvg({ serviceId }: { serviceId: ServiceId }) {
  switch (serviceId) {
    case 'govt-services':
      return (
        <svg
          viewBox="0 0 640 360"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            width="640"
            height="360"
            className="fill-[#EBF4F6] dark:fill-[#0F2028]"
          />
          {/* Subtle grid */}
          <path
            d="M0 90H640M0 180H640M0 270H640M160 0V360M320 0V360M480 0V360"
            className="stroke-[#166880]/10 dark:stroke-[#2C94B0]/15"
            strokeWidth="1"
          />
          {/* Background soft dusty-rose arch */}
          <circle
            cx="500"
            cy="280"
            r="140"
            className="fill-[#D6AEB6]/25 dark:fill-[#9E747E]/15"
          />
          <circle
            cx="120"
            cy="80"
            r="95"
            className="fill-[#166880]/12 dark:fill-[#166880]/20"
          />

          {/* Main Official Certificate Document */}
          <g className="animate-ohs-float">
            <rect
              x="160"
              y="56"
              width="220"
              height="248"
              rx="14"
              className="fill-white dark:fill-[#152A33] stroke-[#166880]/30 dark:stroke-[#2C94B0]/40"
              strokeWidth="2"
            />
            <rect
              x="160"
              y="56"
              width="220"
              height="44"
              rx="14"
              fill="#166880"
            />
            <rect x="160" y="84" width="220" height="16" fill="#166880" />
            {/* Emblem Circle */}
            <circle cx="192" cy="78" r="10" fill="#F27D16" />
            <rect x="214" y="72" width="110" height="7" rx="3.5" fill="#FFFFFF" fillOpacity="0.92" />
            <rect x="214" y="84" width="70" height="5" rx="2.5" fill="#D6AEB6" />

            {/* Document Rows */}
            <rect x="184" y="122" width="172" height="10" rx="5" className="fill-[#166880]/20 dark:fill-[#2C94B0]/30" />
            <rect x="184" y="144" width="140" height="8" rx="4" className="fill-[#0F242C]/15 dark:fill-white/20" />
            <rect x="184" y="164" width="156" height="8" rx="4" className="fill-[#0F242C]/15 dark:fill-white/20" />
            <rect x="184" y="192" width="90" height="8" rx="4" className="fill-[#9E747E]/45" />
            <rect x="184" y="212" width="128" height="8" rx="4" className="fill-[#0F242C]/12 dark:fill-white/15" />

            {/* Animated verification scan bar */}
            <rect
              x="176"
              y="120"
              width="188"
              height="3"
              rx="1.5"
              fill="#F27D16"
              className="animate-ohs-scan"
            />

            {/* Verified Seal */}
            <circle cx="332" cy="252" r="24" fill="#F27D16" fillOpacity="0.16" />
            <circle cx="332" cy="252" r="16" fill="#F27D16" />
            <path
              d="M325 252L330 257L340 246"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Secondary ID Card floating right */}
          <g className="animate-ohs-float-delayed">
            <rect
              x="354"
              y="118"
              width="154"
              height="104"
              rx="12"
              className="fill-white dark:fill-[#1A3440] stroke-[#0D5C75]/35 dark:stroke-[#2C94B0]/50"
              strokeWidth="2"
            />
            <rect x="370" y="136" width="38" height="44" rx="6" fill="#D6AEB6" />
            <circle cx="389" cy="151" r="8" fill="#9E747E" />
            <path d="M377 173C377 166 382 162 389 162C396 162 401 166 401 173" fill="#9E747E" />
            <rect x="420" y="140" width="72" height="8" rx="4" fill="#166880" />
            <rect x="420" y="156" width="56" height="6" rx="3" className="fill-[#0F242C]/20 dark:fill-white/25" />
            <rect x="420" y="170" width="64" height="6" rx="3" className="fill-[#0F242C]/15 dark:fill-white/20" />
            <rect x="370" y="194" width="122" height="12" rx="6" className="fill-[#166880]/15 dark:fill-[#2C94B0]/25" />
          </g>
        </svg>
      );

    case 'career-counselling':
      return (
        <svg
          viewBox="0 0 640 360"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            width="640"
            height="360"
            className="fill-[#ECF4F6] dark:fill-[#0F2028]"
          />
          <circle
            cx="150"
            cy="280"
            r="120"
            className="fill-[#D6AEB6]/25 dark:fill-[#9E747E]/15"
          />
          <circle
            cx="510"
            cy="90"
            r="100"
            className="fill-[#166880]/12 dark:fill-[#166880]/20"
          />

          {/* Roadmap Curve */}
          <path
            d="M90 278C175 278 195 190 285 190C365 190 390 116 495 104"
            stroke="#166880"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="10 10"
          />

          {/* Milestone 1 */}
          <g className="animate-ohs-float">
            <rect
              x="76"
              y="194"
              width="126"
              height="62"
              rx="10"
              className="fill-white dark:fill-[#162C36] stroke-[#166880]/30"
              strokeWidth="2"
            />
            <rect x="92" y="212" width="54" height="7" rx="3.5" fill="#166880" />
            <rect x="92" y="228" width="90" height="6" rx="3" className="fill-[#0F242C]/20 dark:fill-white/25" />
            <circle cx="138" cy="272" r="11" fill="#166880" />
            <circle cx="138" cy="272" r="5" fill="#FFFFFF" />
          </g>

          {/* Milestone 2 */}
          <g className="animate-ohs-float-delayed">
            <rect
              x="234"
              y="98"
              width="142"
              height="68"
              rx="10"
              className="fill-white dark:fill-[#162C36] stroke-[#9E747E]/45"
              strokeWidth="2"
            />
            <rect x="252" y="116" width="70" height="7" rx="3.5" fill="#9E747E" />
            <rect x="252" y="132" width="102" height="6" rx="3" className="fill-[#0F242C]/20 dark:fill-white/25" />
            <rect x="252" y="145" width="80" height="6" rx="3" className="fill-[#0F242C]/15 dark:fill-white/15" />
            <circle cx="305" cy="188" r="12" fill="#9E747E" />
            <circle cx="305" cy="188" r="5" fill="#FFFFFF" />
          </g>

          {/* Compass & Target Destination */}
          <g className="animate-ohs-float">
            <circle
              cx="508"
              cy="104"
              r="42"
              className="fill-white dark:fill-[#162C36] stroke-[#F27D16]"
              strokeWidth="3"
            />
            <circle cx="508" cy="104" r="28" fill="#F27D16" fillOpacity="0.16" />
            <path
              d="M496 116L504 94L522 88L514 110L496 116Z"
              fill="#F27D16"
            />
            <circle cx="508" cy="104" r="4" fill="#FFFFFF" />
          </g>

          {/* Goal Card Bottom Right */}
          <rect
            x="408"
            y="214"
            width="160"
            height="86"
            rx="12"
            fill="#0D5C75"
          />
          <rect x="428" y="236" width="84" height="8" rx="4" fill="#FFFFFF" />
          <rect x="428" y="254" width="118" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.55" />
          <rect x="428" y="270" width="94" height="12" rx="6" fill="#F27D16" />
        </svg>
      );

    case 'typing-work':
      return (
        <svg
          viewBox="0 0 640 360"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            width="640"
            height="360"
            className="fill-[#ECF4F6] dark:fill-[#0F2028]"
          />
          <circle
            cx="520"
            cy="270"
            r="125"
            className="fill-[#D6AEB6]/22 dark:fill-[#9E747E]/15"
          />

          {/* Formatted Document Sheet */}
          <g className="animate-ohs-float">
            <rect
              x="166"
              y="36"
              width="308"
              height="214"
              rx="14"
              className="fill-white dark:fill-[#162C36] stroke-[#166880]/30"
              strokeWidth="2"
            />
            {/* Top accent bar */}
            <rect x="190" y="58" width="94" height="12" rx="6" fill="#166880" />
            <rect x="394" y="58" width="56" height="12" rx="6" fill="#D6AEB6" />

            {/* Typed lines */}
            <rect x="190" y="92" width="260" height="8" rx="4" className="fill-[#0F242C]/20 dark:fill-white/25" />
            <rect x="190" y="112" width="234" height="8" rx="4" className="fill-[#0F242C]/15 dark:fill-white/20" />
            <rect x="190" y="132" width="248" height="8" rx="4" className="fill-[#0F242C]/15 dark:fill-white/20" />

            {/* Active Typing Line + Blinking Orange Cursor */}
            <rect x="190" y="160" width="168" height="9" rx="4.5" fill="#166880" fillOpacity="0.85" />
            <rect
              x="364"
              y="156"
              width="4"
              height="18"
              rx="2"
              fill="#F27D16"
              className="animate-ohs-blink"
            />

            {/* Bottom columns */}
            <rect x="190" y="194" width="118" height="34" rx="8" className="fill-[#EEF5F7] dark:fill-[#0F2028]" />
            <rect x="322" y="194" width="128" height="34" rx="8" className="fill-[#EEF5F7] dark:fill-[#0F2028]" />
            <rect x="204" y="207" width="76" height="7" rx="3.5" fill="#9E747E" />
            <rect x="336" y="207" width="84" height="7" rx="3.5" fill="#166880" />
          </g>

          {/* Stylized Minimal Keyboard Deck */}
          <rect
            x="116"
            y="264"
            width="408"
            height="68"
            rx="14"
            fill="#0D5C75"
          />
          {/* Key Row 1 */}
          <rect x="138" y="278" width="32" height="16" rx="4" fill="#FFFFFF" fillOpacity="0.88" />
          <rect x="178" y="278" width="32" height="16" rx="4" fill="#FFFFFF" fillOpacity="0.88" />
          <rect x="218" y="278" width="32" height="16" rx="4" fill="#FFFFFF" fillOpacity="0.88" />
          <rect x="258" y="278" width="32" height="16" rx="4" fill="#F27D16" className="animate-ohs-pulse-soft" />
          <rect x="298" y="278" width="32" height="16" rx="4" fill="#FFFFFF" fillOpacity="0.88" />
          <rect x="338" y="278" width="32" height="16" rx="4" fill="#FFFFFF" fillOpacity="0.88" />
          <rect x="378" y="278" width="32" height="16" rx="4" fill="#FFFFFF" fillOpacity="0.88" />
          <rect x="418" y="278" width="32" height="16" rx="4" fill="#FFFFFF" fillOpacity="0.88" />
          <rect x="458" y="278" width="44" height="16" rx="4" fill="#D6AEB6" />
          {/* Key Row 2 / Spacebar */}
          <rect x="138" y="302" width="56" height="16" rx="4" fill="#FFFFFF" fillOpacity="0.72" />
          <rect x="204" y="302" width="196" height="16" rx="4" fill="#FFFFFF" fillOpacity="0.92" />
          <rect x="410" y="302" width="92" height="16" rx="4" fill="#F27D16" />
        </svg>
      );

    case 'accounting':
      return (
        <svg
          viewBox="0 0 640 360"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            width="640"
            height="360"
            className="fill-[#ECF4F6] dark:fill-[#0F2028]"
          />
          <circle
            cx="130"
            cy="95"
            r="110"
            className="fill-[#166880]/12 dark:fill-[#166880]/20"
          />
          <circle
            cx="520"
            cy="280"
            r="125"
            className="fill-[#D6AEB6]/25 dark:fill-[#9E747E]/15"
          />

          {/* Main Ledger Sheet */}
          <g className="animate-ohs-float">
            <rect
              x="98"
              y="58"
              width="310"
              height="244"
              rx="14"
              className="fill-white dark:fill-[#162C36] stroke-[#166880]/30"
              strokeWidth="2"
            />
            <rect x="122" y="82" width="112" height="10" rx="5" fill="#166880" />
            <rect x="318" y="82" width="66" height="10" rx="5" fill="#F27D16" />

            {/* Bar Chart Inside Ledger */}
            <rect x="132" y="198" width="28" height="72" rx="6" className="fill-[#166880]/35 dark:fill-[#2C94B0]/40" />
            <rect x="176" y="168" width="28" height="102" rx="6" fill="#166880" />
            <rect x="220" y="184" width="28" height="86" rx="6" fill="#D6AEB6" />
            <rect x="264" y="142" width="28" height="128" rx="6" fill="#0D5C75" />
            <rect x="308" y="120" width="28" height="150" rx="6" fill="#F27D16" className="animate-ohs-pulse-soft" />
            <rect x="352" y="152" width="28" height="118" rx="6" fill="#166880" />

            {/* Baseline */}
            <line
              x1="122"
              y1="274"
              x2="388"
              y2="274"
              className="stroke-[#0F242C]/20 dark:stroke-white/25"
              strokeWidth="2"
            />
          </g>

          {/* Calculator Widget Floating Right */}
          <g className="animate-ohs-float-delayed">
            <rect
              x="388"
              y="88"
              width="156"
              height="208"
              rx="16"
              fill="#0D5C75"
            />
            <rect x="406" y="108" width="120" height="40" rx="8" fill="#EBF4F6" />
            <rect x="456" y="122" width="58" height="12" rx="4" fill="#0D5C75" />

            {/* Keypad */}
            <rect x="406" y="164" width="32" height="24" rx="5" fill="#FFFFFF" fillOpacity="0.9" />
            <rect x="450" y="164" width="32" height="24" rx="5" fill="#FFFFFF" fillOpacity="0.9" />
            <rect x="494" y="164" width="32" height="24" rx="5" fill="#D6AEB6" />

            <rect x="406" y="198" width="32" height="24" rx="5" fill="#FFFFFF" fillOpacity="0.9" />
            <rect x="450" y="198" width="32" height="24" rx="5" fill="#FFFFFF" fillOpacity="0.9" />
            <rect x="494" y="198" width="32" height="24" rx="5" fill="#D6AEB6" />

            <rect x="406" y="232" width="76" height="44" rx="6" fill="#FFFFFF" fillOpacity="0.88" />
            <rect x="494" y="232" width="32" height="44" rx="6" fill="#F27D16" />
          </g>
        </svg>
      );

    case 'school-projects':
      return (
        <svg
          viewBox="0 0 640 360"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            width="640"
            height="360"
            className="fill-[#ECF4F6] dark:fill-[#0F2028]"
          />
          <circle
            cx="500"
            cy="95"
            r="115"
            className="fill-[#D6AEB6]/28 dark:fill-[#9E747E]/18"
          />
          <circle
            cx="135"
            cy="275"
            r="115"
            className="fill-[#166880]/12 dark:fill-[#166880]/20"
          />

          {/* Presentation / Science Chart Board */}
          <g className="animate-ohs-float">
            <rect
              x="108"
              y="54"
              width="292"
              height="218"
              rx="14"
              className="fill-white dark:fill-[#162C36] stroke-[#166880]/35"
              strokeWidth="2"
            />
            <rect x="108" y="54" width="292" height="36" rx="14" fill="#166880" />
            <rect x="108" y="76" width="292" height="14" fill="#166880" />
            <circle cx="132" cy="72" r="5" fill="#F27D16" />
            <circle cx="148" cy="72" r="5" fill="#D6AEB6" />
            <rect x="168" y="68" width="120" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.9" />

            {/* Science Orbit Diagram inside Chart */}
            <g className="animate-ohs-orbit" style={{ transformOrigin: '214px 176px' }}>
              <ellipse
                cx="214"
                cy="176"
                rx="54"
                ry="22"
                stroke="#166880"
                strokeWidth="2.5"
                transform="rotate(-24 214 176)"
              />
              <ellipse
                cx="214"
                cy="176"
                rx="54"
                ry="22"
                stroke="#9E747E"
                strokeWidth="2.5"
                transform="rotate(28 214 176)"
              />
              <circle cx="260" cy="154" r="6" fill="#F27D16" />
            </g>
            <circle cx="214" cy="176" r="13" fill="#F27D16" />

            {/* Chart Annotations */}
            <rect x="292" y="126" width="84" height="9" rx="4.5" fill="#0D5C75" />
            <rect x="292" y="146" width="76" height="6" rx="3" className="fill-[#0F242C]/20 dark:fill-white/25" />
            <rect x="292" y="162" width="66" height="6" rx="3" className="fill-[#0F242C]/15 dark:fill-white/20" />
            <rect x="292" y="186" width="80" height="58" rx="8" className="fill-[#EEF5F7] dark:fill-[#0F2028]" />
            <path d="M306 230L324 208L340 220L360 198" stroke="#F27D16" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* 3D Isometric Model Block & Ruler Right */}
          <g className="animate-ohs-float-delayed">
            <rect
              x="426"
              y="112"
              width="126"
              height="176"
              rx="14"
              className="fill-white dark:fill-[#1A3440] stroke-[#9E747E]/45"
              strokeWidth="2"
            />
            {/* Isometric Cube */}
            <polygon points="489,138 529,160 489,182 449,160" fill="#F27D16" />
            <polygon points="449,160 489,182 489,226 449,204" fill="#166880" />
            <polygon points="529,160 489,182 489,226 529,204" fill="#0D5C75" />
            <rect x="448" y="246" width="82" height="8" rx="4" fill="#9E747E" />
            <rect x="458" y="262" width="62" height="6" rx="3" className="fill-[#0F242C]/20 dark:fill-white/25" />
          </g>

          {/* Bottom Ruler Accent */}
          <rect x="148" y="294" width="230" height="22" rx="6" fill="#F27D16" />
          <path
            d="M168 294V303M188 294V306M208 294V303M228 294V306M248 294V303M268 294V306M288 294V303M308 294V306M328 294V303M348 294V306"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
        </svg>
      );
  }
}
