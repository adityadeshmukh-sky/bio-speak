/**
 * BioConnect Character / Mascot Loader ("Dr. Vayu")
 * Renders an animated clinical animal-welfare mascot that bridges
 * acoustic frequency capture -> BioSpeak AI Assistant reasoning.
 */

window.BioMascotLoader = (function () {
  const STAGES = {
    listening: {
      badge: 'Capturing Acoustic Frequency',
      title: 'Vayu is listening to vocal & posture cues...',
      subtitle: 'Sampling harmonic pitch, cadence, and ambient noise floor.',
      progressLabel: 'Stage 1/3 • Frequency Capture',
    },
    transmitting: {
      badge: 'Frequency → AI Assistant',
      title: 'Sending frequency signature to BioSpeak AI...',
      subtitle: 'Encoding spectral telemetry packets for behavioural triage.',
      progressLabel: 'Stage 2/3 • Streaming Telemetry',
    },
    interpreting: {
      badge: 'AI Assistant Processing',
      title: 'BioSpeak AI is interpreting biomarkers...',
      subtitle: 'Cross-referencing species vocalizations with clinical safety rules.',
      progressLabel: 'Stage 3/3 • Evidence Synthesis',
    },
  };

  function getMascotSVG(compact) {
    const size = compact ? 'w-14 h-14' : 'w-24 h-24';
    return `
      <svg viewBox="0 0 120 120" class="${size} shrink-0 select-none" role="img" aria-label="Dr. Vayu BioConnect Mascot Loader">
        <defs>
          <linearGradient id="vayuCoat" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#0B6E6E" />
            <stop offset="100%" stop-color="#005454" />
          </linearGradient>
          <linearGradient id="vayuFace" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#EAF1FF" />
            <stop offset="100%" stop-color="#D3E4FE" />
          </linearGradient>
          <linearGradient id="vayuAccent" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#84D4D3" />
            <stop offset="100%" stop-color="#9DEDEC" />
          </linearGradient>
        </defs>

        <!-- Acoustic Frequency Rings -->
        <circle cx="60" cy="62" r="46" fill="none" stroke="#84D4D3" stroke-width="1.5" stroke-dasharray="6 5" class="mascot-freq-ring-1" />
        <circle cx="60" cy="62" r="46" fill="none" stroke="#3B6090" stroke-width="1.2" class="mascot-freq-ring-2" />

        <g class="mascot-float">
          <!-- Clinical Coat / Shoulders -->
          <path d="M28 106 C28 86, 42 78, 60 78 C78 78, 92 86, 92 106 Z" fill="url(#vayuCoat)" />
          <!-- Coat Collar / Lapels -->
          <path d="M47 79 L60 95 L73 79" fill="#FFFFFF" opacity="0.92" />
          <!-- Stethoscope Tube -->
          <path d="M43 82 C40 95, 50 101, 60 101 C70 101, 80 95, 77 82" fill="none" stroke="#9DEDEC" stroke-width="2.8" stroke-linecap="round" />
          <circle cx="60" cy="101" r="4.5" fill="#FFB68E" stroke="#FFFFFF" stroke-width="1.4" />

          <!-- Head Group -->
          <g class="mascot-head-tilt">
            <!-- Acoustic Antenna -->
            <line x1="60" y1="24" x2="60" y2="12" stroke="#005454" stroke-width="3" stroke-linecap="round" />
            <circle cx="60" cy="10" r="4.5" fill="#84D4D3" class="mascot-beacon" />

            <!-- Ears -->
            <path d="M33 42 L26 20 L46 31 Z" fill="#005454" stroke="#0B6E6E" stroke-width="1.5" stroke-linejoin="round" />
            <path d="M87 42 L94 20 L74 31 Z" fill="#005454" stroke="#0B6E6E" stroke-width="1.5" stroke-linejoin="round" />
            <path d="M35 39 L30 25 L43 32 Z" fill="#9DEDEC" opacity="0.55" />
            <path d="M85 39 L90 25 L77 32 Z" fill="#9DEDEC" opacity="0.55" />

            <!-- Head Base -->
            <rect x="30" y="28" width="60" height="50" rx="22" fill="url(#vayuCoat)" />

            <!-- Face Mask -->
            <rect x="36" y="37" width="48" height="36" rx="16" fill="url(#vayuFace)" />

            <!-- Clinical Headphones -->
            <rect x="23" y="42" width="9" height="22" rx="4.5" fill="#3B6090" />
            <rect x="88" y="42" width="9" height="22" rx="4.5" fill="#3B6090" />
            <rect x="25" y="46" width="5" height="14" rx="2.5" fill="#84D4D3" />
            <rect x="90" y="46" width="5" height="14" rx="2.5" fill="#84D4D3" />

            <!-- Eyes -->
            <g class="mascot-eye">
              <circle cx="49" cy="52" r="4.2" fill="#0B1C30" />
              <circle cx="50.3" cy="50.6" r="1.4" fill="#FFFFFF" />
            </g>
            <g class="mascot-eye">
              <circle cx="71" cy="52" r="4.2" fill="#0B1C30" />
              <circle cx="72.3" cy="50.6" r="1.4" fill="#FFFFFF" />
            </g>

            <!-- Nose & Friendly Smile -->
            <ellipse cx="60" cy="59" rx="3.8" ry="2.6" fill="#005454" />
            <path d="M54 64 Q60 68.5 66 64" fill="none" stroke="#0B1C30" stroke-width="2" stroke-linecap="round" />

            <!-- Cheek Blushes -->
            <circle cx="42" cy="59" r="3" fill="#FFB68E" opacity="0.55" />
            <circle cx="78" cy="59" r="3" fill="#FFB68E" opacity="0.55" />
          </g>
        </g>
      </svg>
    `;
  }

  function getFrequencyBridgeSVG(frequencyHz) {
    return `
      <div class="flex items-center gap-2 px-3 py-2 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
        <div class="flex flex-col">
          <span class="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums">${frequencyHz || '440 Hz'}</span>
          <span class="font-body text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Frequency</span>
        </div>

        <svg viewBox="0 0 80 28" class="w-16 h-7 shrink-0" aria-hidden="true">
          <!-- Equalizer Bars -->
          <rect x="2" y="10" width="3" height="12" rx="1.5" fill="#0B6E6E" class="eq-bar" />
          <rect x="7" y="6" width="3" height="16" rx="1.5" fill="#005454" class="eq-bar" />
          <rect x="12" y="12" width="3" height="10" rx="1.5" fill="#3B6090" class="eq-bar" />

          <!-- Signal Track -->
          <line x1="20" y1="14" x2="74" y2="14" stroke="#BEC9C8" stroke-width="1.5" stroke-dasharray="3 3" />

          <!-- Traveling Frequency Packets -->
          <circle cx="20" cy="14" r="3" fill="#005454" class="freq-packet-1" />
          <circle cx="20" cy="14" r="2.6" fill="#3B6090" class="freq-packet-2" />
          <circle cx="20" cy="14" r="2.2" fill="#84D4D3" class="freq-packet-3" />
        </svg>

        <div class="flex flex-col text-right">
          <span class="font-body text-label-md text-light-primary dark:text-dark-primary">BioSpeak AI</span>
          <span class="font-body text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Assistant</span>
        </div>
      </div>
    `;
  }

  function renderCard({ stage = 'transmitting', frequencyHz = '440 Hz', species = 'Indian Pariah Dog', customMessage = '' } = {}) {
    const info = STAGES[stage] || STAGES.transmitting;
    return `
      <div class="mascot-loader-card p-gutter-md flex flex-col gap-gutter-sm" role="status" aria-live="polite">
        <div class="flex flex-col sm:flex-row sm:items-center gap-gutter-md">
          <div class="flex items-center justify-center">
            ${getMascotSVG(false)}
          </div>
          <div class="flex-1 min-w-0 flex flex-col gap-gutter-xs">
            <div class="flex flex-wrap items-center justify-between gap-gutter-xs">
              <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-body text-label-sm">
                <span class="w-1.5 h-1.5 rounded-full bg-light-on-primary-container animate-pulse"></span>
                ${info.badge}
              </span>
              <span class="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary tabular-nums">${species}</span>
            </div>

            <h3 class="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              ${customMessage || info.title}
            </h3>
            <p class="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              ${info.subtitle}
            </p>

            <div class="pt-1 flex flex-wrap items-center justify-between gap-2">
              ${getFrequencyBridgeSVG(frequencyHz)}
              <span class="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                ${info.progressLabel}
              </span>
            </div>
          </div>
        </div>

        <!-- Animated Sweep Progress Track -->
        <div class="w-full h-1.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high overflow-hidden">
          <div class="h-full w-1/3 rounded-full bg-light-primary dark:bg-dark-primary mascot-progress-sweep"></div>
        </div>
      </div>
    `;
  }

  function renderInlineBubble({ frequencyHz = '440 Hz', stageText = 'Vayu is relaying frequency data to BioSpeak AI...' } = {}) {
    return `
      <div class="mascot-loader-card p-3 flex items-center gap-3" role="status" aria-live="polite">
        ${getMascotSVG(true)}
        <div class="flex-1 min-w-0 flex flex-col gap-1.5">
          <div class="flex items-center justify-between gap-2">
            <span class="font-body text-label-md text-light-primary dark:text-dark-primary">Dr. Vayu • Mascot Loader</span>
            <span class="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary tabular-nums">${frequencyHz}</span>
          </div>
          <p class="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">${stageText}</p>
          <div class="w-full h-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high overflow-hidden">
            <div class="h-full w-1/3 rounded-full bg-light-primary dark:bg-dark-primary mascot-progress-sweep"></div>
          </div>
        </div>
      </div>
    `;
  }

  return {
    renderCard,
    renderInlineBubble,
  };
})();
