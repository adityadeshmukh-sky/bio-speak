/**
 * BioConnect Animal Health & Welfare Network — Application Logic
 */

const state = {
  currentView: 'dashboard',
  species: 'Indian Pariah Dog',
  frequencyHz: '540 Hz',
  frequencyNote: 'High-pitched whine + hind-limb weight shift',
  micActive: false,
  isProcessingAI: false,
  analysesCount: 18,
  bioMapCategory: 'All',
  selectedCentreId: 'kaveri',
};

// -------------------- DATA --------------------
const CENTRES = [
  {
    id: 'kaveri',
    name: 'Kaveri Stray Care Trust',
    shortName: 'Kaveri Stray Care',
    category: 'Shelter',
    distance: '1.8 km',
    status: 'Verified organisation',
    statusTone: 'success',
    badgeShort: 'Verified • 24/7 Vet',
    address: '12th Main, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
    services: '24/7 Trauma Triage, ABC Sterilization, Adoption Centre, Community Feeding Coordination.',
    hours: 'Open 24 hours (Emergency) • Visiting: 10:00–17:00',
    contact: '+91 80 4123 8890 • care@kaveristray.org',
  },
  {
    id: 'avian',
    name: 'Avian & Wildlife Rescue Hub',
    shortName: 'Avian Rescue Hub',
    category: 'Wildlife',
    distance: '4.2 km',
    status: 'Registration checked',
    statusTone: 'secondary',
    badgeShort: 'Reg Checked • Birds',
    address: 'Domlur 2nd Stage, Ward 112, Bengaluru 560071',
    services: 'Raptor & Songbird Rehabilitation, Wing Splinting, Protected Wildlife Triage.',
    hours: '07:00–20:00 Daily • Wildlife Helpline Active',
    contact: '+91 80 2535 7710 • avian@wildlifehub.in',
  },
  {
    id: 'prani',
    name: 'Prani Raksha Gaushala',
    shortName: 'Prani Gaushala',
    category: 'Gaushala',
    distance: '6.4 km',
    status: 'Verification pending',
    statusTone: 'warning',
    badgeShort: 'Pending • Cattle',
    address: 'Whitefield Main Rd, Bengaluru 560066',
    services: 'Indigenous Cattle Shelter, Fodder Bank, Mobile Large-Animal First Aid.',
    hours: '06:30–18:30 Daily',
    contact: '+91 80 2845 3309 • info@pranigaushala.org',
  },
  {
    id: 'cupa',
    name: 'CUPA Trauma & Vet Hospital',
    shortName: 'CUPA Trauma Unit',
    category: 'Vet',
    distance: '3.1 km',
    status: 'Verified organisation',
    statusTone: 'success',
    badgeShort: 'Verified • Trauma',
    address: 'KVAFSU Campus, Hebbal / Koramangala Link, Bengaluru 560024',
    services: 'Orthopaedic Surgery, Emergency Triage, Post-Op Recovery Kennels.',
    hours: 'Open 24 hours',
    contact: '+91 80 2294 7300 • trauma@cupabangalore.org',
  },
  {
    id: 'indievet',
    name: 'Indiranagar Community Vet Clinic',
    shortName: 'Community Vet Clinic',
    category: 'Vet',
    distance: '2.3 km',
    status: 'Verified organisation',
    statusTone: 'success',
    badgeShort: 'Verified • Clinic',
    address: '100 Feet Road, Indiranagar, Bengaluru 560038',
    services: 'Anti-Rabies Vaccination, Wound Dressing, Preventive Diagnostics.',
    hours: '09:00–21:00 Mon–Sun',
    contact: '+91 80 4092 1188 • clinic@indievet.in',
  },
  {
    id: 'korafeed',
    name: 'Koramangala Feeding & Care Collective',
    shortName: 'Kora Feeding Hub',
    category: 'Shelter',
    distance: '5.0 km',
    status: 'Registration checked',
    statusTone: 'secondary',
    badgeShort: 'Reg Checked • Feed',
    address: '4th Block, Koramangala, Bengaluru 560034',
    services: 'Evening Kibble Stations, Clean Water Bowls, Puppy Foster Network.',
    hours: '17:30–20:30 Daily',
    contact: '+91 98450 22190 • hello@koracare.org',
  },
];

const RESCUE_REPORTS = [
  {
    id: '#BC-408',
    title: 'Indian Pariah Dog',
    badge: 'Injured • Routed to CUPA',
    tone: 'error',
    desc: 'Koramangala 4th Block (approx. 2.1 km) • Right hind limb limp observed at 08:40. Rescue unit dispatched.',
  },
  {
    id: '#BC-399',
    title: 'Community Feeding Point',
    badge: 'Active • 18:30 Daily',
    tone: 'success',
    desc: 'Indiranagar 100ft Rd Park Gate • Clean water bowls & evening kibble station maintained by 4 volunteers.',
  },
  {
    id: '#BC-392',
    title: 'Spotted Owlet (Wildlife)',
    badge: 'Protected • Location Masked',
    tone: 'secondary',
    desc: 'Exact coordinates hidden for wildlife protection. Currently recovering at Avian & Wildlife Rescue Hub.',
  },
];

const COMMUNITY_POSTS = [
  {
    category: 'Adoption Opportunity',
    tone: 'success',
    title: '2 Vaccinated Indie Pups Ready for Foster/Adoption',
    body: 'Posted by Kaveri Stray Care Trust • Sterilization & first-year vaccine covered.',
    action: 'View Adoption Criteria',
  },
  {
    category: 'Volunteering Event',
    tone: 'secondary',
    title: 'Sunday Community Anti-Rabies & Feeding Drive',
    body: 'Indiranagar Ward 148 • 14 volunteers registered • 07:30–10:30 AM.',
    action: 'Join Volunteer Shift',
  },
  {
    category: 'Responsible Care & Moderation',
    tone: 'warning',
    title: 'Safe Bird Rescue Protocol & Info Reporting',
    body: 'Never force-feed water to injured birds. Report outdated NGO contacts for review.',
    action: 'Report Outdated Listing',
  },
];

const ANIMAL_PROFILES = {
  '#BC-408': {
    species: 'Indian Pariah Dog',
    status: 'Urgent triage',
    location: 'Koramangala 4th Block',
    frequency: '540 Hz (Short high-pitched whine)',
    notes: 'Mild right hind limp observed; CUPA Trauma Unit dispatched. Keep calm 2m buffer.',
  },
  '#BC-392': {
    species: 'Spotted Owlet (Protected Wildlife)',
    status: 'In rehab',
    location: 'Masked (Ward-level privacy)',
    frequency: '1,420 Hz (Alert trill)',
    notes: 'Left wing-tuck recovering steadily at Avian & Wildlife Rescue Hub.',
  },
  '#BC-385': {
    species: 'Domestic Tabby Cat',
    status: 'Healthy check',
    location: 'HSR Layout Sector 2',
    frequency: '26 Hz (Steady purr cadence)',
    notes: 'Post-vaccination calm baseline. Appetite and hydration normal.',
  },
};

// -------------------- NAVIGATION & THEME --------------------
function navigateTo(viewId) {
  state.currentView = viewId;
  document.querySelectorAll('.bc-view').forEach((el) => el.classList.add('hidden'));
  const target = document.getElementById(`view-${viewId}`);
  if (target) {
    target.classList.remove('hidden');
  }

  // Update active nav styling
  document.querySelectorAll('.nav-item').forEach((btn) => {
    const isActive = btn.dataset.nav === viewId;
    btn.classList.toggle('bg-light-primary', isActive);
    btn.classList.toggle('dark:bg-dark-primary', isActive);
    btn.classList.toggle('text-light-on-primary', isActive);
    btn.classList.toggle('dark:text-dark-on-primary', isActive);
    btn.classList.toggle('text-light-on-surface-variant', !isActive);
    btn.classList.toggle('dark:text-dark-on-surface-variant', !isActive);
    btn.classList.toggle('hover:bg-light-surface-container-low', !isActive);
    btn.classList.toggle('dark:hover:bg-dark-surface-container-low', !isActive);
  });

  // Hide sidebar on auth screen for clean sign-in
  const sidebar = document.getElementById('sidebar-rail');
  const mobileBar = document.getElementById('mobile-topbar');
  if (viewId === 'auth') {
    sidebar.classList.add('lg:hidden');
    mobileBar.classList.add('hidden');
  } else {
    sidebar.classList.remove('lg:hidden');
    mobileBar.classList.remove('hidden');
  }

  toggleMobileNav(false);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileNav(open) {
  const sidebar = document.getElementById('sidebar-rail');
  const backdrop = document.getElementById('mobile-backdrop');
  if (open) {
    sidebar.classList.remove('-translate-x-full');
    backdrop.classList.remove('hidden');
  } else {
    sidebar.classList.add('-translate-x-full');
    backdrop.classList.add('hidden');
  }
}

function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.classList.toggle('dark');
  localStorage.setItem('bioconnect-theme', isDark ? 'dark' : 'light');
  document.querySelectorAll('.theme-icon').forEach((icon) => {
    icon.textContent = isDark ? 'light_mode' : 'dark_mode';
  });
}

function initTheme() {
  const saved = localStorage.getItem('bioconnect-theme');
  if (saved === 'dark') {
    document.documentElement.classList.add('dark');
    document.querySelectorAll('.theme-icon').forEach((icon) => {
      icon.textContent = 'light_mode';
    });
  }
}

// -------------------- BIOSPEAK AI & FREQUENCY ANALYZER --------------------
let audioCtx = null;
let analyser = null;
let micStream = null;
let animFrameId = null;
let simPhase = 0;

function selectSpecies(species, btn) {
  state.species = species;
  document.querySelectorAll('.species-pill').forEach((pill) => {
    pill.className =
      'species-pill px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-body text-label-md';
  });
  btn.className =
    'species-pill px-gutter-md py-gutter-xs rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-body text-label-md';
  showToast(`Species set to ${species}`);
}

function applyFrequencyPreset(freq, species, note) {
  state.frequencyHz = freq;
  state.frequencyNote = note;
  state.species = species;
  document.getElementById('freq-readout').textContent = `${freq} • Peak`;

  document.querySelectorAll('.species-pill').forEach((pill) => {
    const match = pill.textContent.trim() === species;
    pill.className = match
      ? 'species-pill px-gutter-md py-gutter-xs rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-body text-label-md'
      : 'species-pill px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-body text-label-md';
  });

  drawSpectrumIdle(parseInt(freq.replace(/,/g, ''), 10) || 440);
  showToast(`Loaded ${freq} acoustic preset for ${species}`);
}

function drawSpectrumIdle(peakHz = 540) {
  const canvas = document.getElementById('frequency-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const bars = 40;
  const barWidth = (w - 24) / bars;
  const peakIndex = Math.min(bars - 2, Math.max(2, Math.floor((peakHz / 2000) * bars)));

  for (let i = 0; i < bars; i++) {
    const dist = Math.abs(i - peakIndex);
    const amp = Math.max(0.14, Math.exp(-dist * 0.25) * 0.85 + Math.sin(i * 0.8) * 0.08);
    const barH = amp * (h - 16);
    ctx.fillStyle = dist < 3 ? '#005454' : '#3B6090';
    ctx.fillRect(12 + i * barWidth, h - 8 - barH, barWidth - 4, barH);
  }
}

async function toggleMicrophoneCapture() {
  if (state.micActive) {
    stopMicrophoneCapture();
    return;
  }

  state.micActive = true;
  document.getElementById('mic-btn-title').textContent = 'Listening Live...';
  document.getElementById('mic-btn-sub').textContent = 'Click to stop & analyze';

  try {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const source = audioCtx.createMediaStreamSource(micStream);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 128;
      source.connect(analyser);
      renderLiveMicSpectrum();
      showToast('Microphone active — capturing live acoustic frequency.');
      return;
    }
  } catch (err) {
    // Fallback to realistic simulated live frequency sweep if mic permission unavailable
  }

  renderSimulatedLiveSpectrum();
  showToast('Simulated live acoustic capture active.');
}

function renderLiveMicSpectrum() {
  if (!state.micActive || !analyser) return;
  const canvas = document.getElementById('frequency-canvas');
  const ctx = canvas.getContext('2d');
  const data = new Uint8Array(analyser.frequencyBinCount);
  analyser.getByteFrequencyData(data);

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const bars = 40;
  const barWidth = (canvas.width - 24) / bars;
  let maxVal = 0;
  let maxIdx = 0;

  for (let i = 0; i < bars; i++) {
    const v = data[i] || 0;
    if (v > maxVal) {
      maxVal = v;
      maxIdx = i;
    }
    const barH = Math.max(6, (v / 255) * (canvas.height - 16));
    ctx.fillStyle = v > 150 ? '#005454' : '#3B6090';
    ctx.fillRect(12 + i * barWidth, canvas.height - 8 - barH, barWidth - 4, barH);
  }

  const estHz = Math.max(26, Math.round((maxIdx + 1) * 48));
  state.frequencyHz = `${estHz} Hz`;
  document.getElementById('freq-readout').textContent = `${state.frequencyHz} • Live`;
  animFrameId = requestAnimationFrame(renderLiveMicSpectrum);
}

function renderSimulatedLiveSpectrum() {
  if (!state.micActive) return;
  const canvas = document.getElementById('frequency-canvas');
  const ctx = canvas.getContext('2d');
  simPhase += 0.14;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const bars = 40;
  const barWidth = (canvas.width - 24) / bars;
  const peakHz = Math.round(380 + Math.sin(simPhase * 0.7) * 180);
  state.frequencyHz = `${peakHz} Hz`;
  document.getElementById('freq-readout').textContent = `${state.frequencyHz} • Live`;

  for (let i = 0; i < bars; i++) {
    const wave = 0.25 + 0.55 * Math.abs(Math.sin(simPhase + i * 0.32));
    const barH = wave * (canvas.height - 16);
    ctx.fillStyle = wave > 0.65 ? '#005454' : '#3B6090';
    ctx.fillRect(12 + i * barWidth, canvas.height - 8 - barH, barWidth - 4, barH);
  }

  animFrameId = requestAnimationFrame(renderSimulatedLiveSpectrum);
}

function stopMicrophoneCapture() {
  state.micActive = false;
  if (animFrameId) cancelAnimationFrame(animFrameId);
  if (micStream) {
    micStream.getTracks().forEach((t) => t.stop());
    micStream = null;
  }
  if (audioCtx) {
    audioCtx.close().catch(() => {});
    audioCtx = null;
  }
  document.getElementById('mic-btn-title').textContent = 'Open Microphone';
  document.getElementById('mic-btn-sub').textContent = 'Record live frequency';
  sendFrequencyToAI();
}

function startSimulatedMic() {
  if (!state.micActive) {
    toggleMicrophoneCapture();
  }
}

function handleMediaUpload(input, type) {
  if (!input.files || !input.files[0]) return;
  const fileName = input.files[0].name;
  state.frequencyNote = `Uploaded ${type}: ${fileName}`;
  showToast(`Loaded ${fileName} — sending frequency telemetry to BioSpeak AI.`);
  sendFrequencyToAI();
}

function triggerSampleFrequency(mode) {
  state.frequencyNote = `Camera posture & species scan (${state.species})`;
  showToast(`Camera posture scan captured for ${state.species}`);
  sendFrequencyToAI();
}

/**
 * Triggers the Character / Mascot Loader ("Dr. Vayu") as frequency telemetry
 * is transmitted to the BioSpeak AI Assistant, then updates both the clinical
 * observation card and the AI Assistant chat thread.
 */
function sendFrequencyToAI() {
  if (state.isProcessingAI) return;
  state.isProcessingAI = true;

  if (state.micActive) {
    state.micActive = false;
    if (animFrameId) cancelAnimationFrame(animFrameId);
    document.getElementById('mic-btn-title').textContent = 'Open Microphone';
    document.getElementById('mic-btn-sub').textContent = 'Record live frequency';
  }

  const loaderSlot = document.getElementById('biospeak-mascot-loader-slot');
  const resultCard = document.getElementById('biospeak-latest-result');
  loaderSlot.classList.remove('hidden');
  resultCard.classList.add('opacity-50');

  // Stage 1: Listening / Capturing Frequency
  loaderSlot.innerHTML = BioMascotLoader.renderCard({
    stage: 'listening',
    frequencyHz: state.frequencyHz,
    species: state.species,
  });

  // Also show inline mascot loader in chat thread
  const chatThread = document.getElementById('biospeak-chat-thread');
  const inlineLoaderId = 'inline-mascot-' + Date.now();
  const loaderWrapper = document.createElement('div');
  loaderWrapper.id = inlineLoaderId;
  loaderWrapper.innerHTML = BioMascotLoader.renderInlineBubble({
    frequencyHz: state.frequencyHz,
    stageText: `Receiving ${state.frequencyHz} frequency from ${state.species}...`,
  });
  chatThread.appendChild(loaderWrapper);
  chatThread.scrollTop = chatThread.scrollHeight;

  // Stage 2: Transmitting Frequency -> AI Assistant
  setTimeout(() => {
    loaderSlot.innerHTML = BioMascotLoader.renderCard({
      stage: 'transmitting',
      frequencyHz: state.frequencyHz,
      species: state.species,
    });
  }, 850);

  // Stage 3: AI Assistant Interpreting
  setTimeout(() => {
    loaderSlot.innerHTML = BioMascotLoader.renderCard({
      stage: 'interpreting',
      frequencyHz: state.frequencyHz,
      species: state.species,
    });
  }, 1750);

  // Complete: Render Evidence-based Interpretation & AI Assistant Message
  setTimeout(() => {
    state.isProcessingAI = false;
    state.analysesCount += 1;
    const metricEl = document.getElementById('metric-analyses-count');
    if (metricEl) metricEl.textContent = state.analysesCount;

    loaderSlot.classList.add('hidden');
    loaderSlot.innerHTML = '';
    resultCard.classList.remove('opacity-50');

    const recordId = `BS-2026-0${92 + (state.analysesCount - 18)}`;
    const interpretation = buildClinicalInterpretation(state.species, state.frequencyHz);

    document.getElementById('biospeak-record-label').textContent =
      `${recordId} • ${state.species} (${state.frequencyHz})`;
    document.getElementById('biospeak-interpretation-text').textContent = interpretation.summary;

    const inlineEl = document.getElementById(inlineLoaderId);
    if (inlineEl) {
      inlineEl.innerHTML = `
        <div class="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-primary/40 rounded p-gutter-sm flex flex-col gap-gutter-xs">
          <div class="flex items-center justify-between">
            <span class="font-body text-label-md text-light-primary dark:text-dark-primary">BioSpeak AI • Frequency Telemetry (${state.frequencyHz})</span>
            <span class="font-mono text-mono-sm text-light-success dark:text-dark-success">${recordId}</span>
          </div>
          <p class="font-body text-body-sm">${interpretation.assistantTip}</p>
        </div>
      `;
      chatThread.scrollTop = chatThread.scrollHeight;
    }

    // Prepend to Dashboard history table
    const tbody = document.getElementById('dashboard-analysis-tbody');
    if (tbody) {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td class="px-gutter-md py-gutter-md font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums">${recordId}</td>
        <td class="px-gutter-md py-gutter-md font-body text-body-md">${state.species} • ${state.frequencyHz}</td>
        <td class="px-gutter-md py-gutter-md font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">${interpretation.shortNote}</td>
        <td class="px-gutter-md py-gutter-md font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">Just now</td>
      `;
      tbody.prepend(row);
    }
  }, 2650);
}

function buildClinicalInterpretation(species, freqHz) {
  const hz = parseInt(String(freqHz).replace(/,/g, ''), 10) || 440;
  if (species.includes('Cat') || hz <= 80) {
    return {
      summary: `Possible behavioural interpretation: Steady low-frequency resonance (${freqHz}) consistent with a calm purr cadence and relaxed facial posture. No acute vocal distress markers detected.`,
      assistantTip: `At ${freqHz}, ${species} vocalizations typically reflect a settled baseline. Continue gentle observation and ensure fresh water is accessible.`,
      shortNote: `Low-frequency ${freqHz}; calm baseline`,
    };
  }
  if (species.includes('Bird') || hz >= 1000) {
    return {
      summary: `Possible behavioural interpretation: High-frequency ${freqHz} alert trills detected. Maintain quiet surroundings, avoid bright flash photography, and check wing symmetry from a safe distance.`,
      assistantTip: `High-frequency (${freqHz}) avian trills indicate heightened vigilance. Do not force-feed water; if grounded, place in a ventilated dark box and contact Avian Rescue Hub.`,
      shortNote: `High-frequency ${freqHz}; alert trill`,
    };
  }
  return {
    summary: `Possible behavioural interpretation: Mid-band ${freqHz} vocalization paired with guarded posture suggests mild discomfort or caution. Approach slowly from the side and avoid sudden handling.`,
    assistantTip: `Based on the ${freqHz} signature for ${species}, keep a calm 2-metre buffer, avoid direct eye contact, and log a Rescue Report if limping or bleeding is visible.`,
    shortNote: `Mid-band ${freqHz}; caution/discomfort`,
  };
}

function handleBioSpeakChatSubmit(event) {
  event.preventDefault();
  const input = document.getElementById('biospeak-chat-input');
  const question = input.value.trim();
  if (!question || state.isProcessingAI) return;

  input.value = '';
  const chatThread = document.getElementById('biospeak-chat-thread');

  // Append user message
  const userMsg = document.createElement('div');
  userMsg.className =
    'bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded p-gutter-sm flex flex-col gap-gutter-xs';
  userMsg.innerHTML = `
    <span class="font-body text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">You</span>
    <p class="font-body text-body-sm"></p>
  `;
  userMsg.querySelector('p').textContent = question;
  chatThread.appendChild(userMsg);

  // Append Character / Mascot Loader while message + frequency context goes to AI Assistant
  const loaderEl = document.createElement('div');
  loaderEl.innerHTML = BioMascotLoader.renderInlineBubble({
    frequencyHz: state.frequencyHz,
    stageText: `Dr. Vayu is sending your question + ${state.frequencyHz} frequency context to BioSpeak AI...`,
  });
  chatThread.appendChild(loaderEl);
  chatThread.scrollTop = chatThread.scrollHeight;

  state.isProcessingAI = true;
  setTimeout(() => {
    state.isProcessingAI = false;
    const reply = generateAIQAReply(question, state.species, state.frequencyHz);
    loaderEl.outerHTML = `
      <div class="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded p-gutter-sm flex flex-col gap-gutter-xs">
        <span class="font-body text-label-md text-light-primary dark:text-dark-primary">BioSpeak AI</span>
        <p class="font-body text-body-sm">${reply}</p>
      </div>
    `;
    chatThread.scrollTop = chatThread.scrollHeight;
  }, 1500);
}

function generateAIQAReply(question, species, freqHz) {
  const q = question.toLowerCase();
  if (q.includes('water') || q.includes('food') || q.includes('feed')) {
    return `For ${species} showing ${freqHz} telemetry, place clean room-temperature water 1–2 metres away so the animal can approach voluntarily without feeling cornered. Never force-feed.`;
  }
  if (q.includes('aggression') || q.includes('bite') || q.includes('fear') || q.includes('ear')) {
    return `With ${freqHz} acoustic patterns, flattened ears or tucked posture most often indicate defensive fear or pain rather than offensive aggression. Give space and avoid sudden reaching.`;
  }
  if (q.includes('vet') || q.includes('rescue') || q.includes('injur') || q.includes('limp')) {
    return `If ${species} shows visible injury or persistent distress at ${freqHz}, open Rescue Reports to auto-route coordinates to CUPA Trauma Unit or Kaveri Stray Care Trust.`;
  }
  return `Considering the active ${freqHz} signature for ${species}: observe ear carriage, breathing rate, and weight-shifting for 60 seconds from a calm 2m distance before attempting any contact.`;
}

// -------------------- BIOMAP --------------------
function setBioMapCategory(cat, btn) {
  state.bioMapCategory = cat;
  document.querySelectorAll('.biomap-cat').forEach((el) => {
    el.className =
      'biomap-cat px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant font-body text-label-md';
  });
  btn.className =
    'biomap-cat px-gutter-md py-gutter-xs rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-body text-label-md';
  filterBioMap();
}

function filterBioMap() {
  const query = (document.getElementById('biomap-search')?.value || '').toLowerCase();
  const filtered = CENTRES.filter((c) => {
    const matchesCat = state.bioMapCategory === 'All' || c.category === state.bioMapCategory;
    const matchesQuery =
      !query ||
      query.includes('bengaluru') ||
      query.includes('560038') ||
      c.name.toLowerCase().includes(query) ||
      c.address.toLowerCase().includes(query);
    return matchesCat && matchesQuery;
  });

  document.getElementById('biomap-count-label').textContent = `Showing ${filtered.length} centres`;
  const grid = document.getElementById('biomap-markers-grid');
  grid.innerHTML = filtered
    .map((c) => {
      const selected = c.id === state.selectedCentreId;
      const borderClass = selected
        ? 'border-2 border-light-primary dark:border-dark-primary'
        : 'border border-light-outline-variant dark:border-dark-outline-variant';
      return `
        <button type="button" onclick="selectCentre('${c.id}')" class="text-left bg-light-surface-container-lowest dark:bg-dark-surface-container-low ${borderClass} rounded-md p-gutter-md flex flex-col gap-gutter-xs hover:border-light-primary transition-colors">
          <div class="flex items-center justify-between w-full">
            <span class="material-symbols-outlined text-title-md text-light-primary dark:text-dark-primary" aria-hidden="true">location_on</span>
            <span class="font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums">${c.distance}</span>
          </div>
          <p class="font-body text-label-lg">${c.shortName}</p>
          <p class="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">${c.badgeShort}</p>
        </button>
      `;
    })
    .join('');

  renderSelectedCentre();
}

function selectCentre(id) {
  state.selectedCentreId = id;
  filterBioMap();
}

function renderSelectedCentre() {
  const c = CENTRES.find((item) => item.id === state.selectedCentreId) || CENTRES[0];
  const card = document.getElementById('biomap-selected-card');
  if (!card) return;
  card.innerHTML = `
    <div class="flex flex-col gap-gutter-md">
      <div class="flex items-start justify-between gap-gutter-sm">
        <div>
          <h2 class="font-headline text-headline-md">${c.name}</h2>
          <p class="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">${c.address} • ${c.distance}</p>
        </div>
        <span class="px-gutter-sm py-gutter-xs rounded-full bg-light-success-container dark:bg-dark-success-container text-light-on-success-container dark:text-dark-on-success-container font-body text-label-md shrink-0">${c.status}</span>
      </div>
      <p class="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">Services: ${c.services}</p>
      <div class="bg-light-surface-container-low dark:bg-dark-surface-container rounded p-gutter-md flex flex-col gap-gutter-xs">
        <p class="font-body text-body-sm">Verified Hours: ${c.hours}</p>
        <p class="font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums">${c.contact}</p>
      </div>
    </div>
    <div class="flex flex-wrap gap-gutter-sm">
      <button type="button" onclick="navigateTo('ngo')" class="flex-1 text-center px-gutter-md py-gutter-sm rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-body text-label-lg hover:bg-light-primary-container">View NGO Profile</button>
      <button type="button" onclick="showToast('Directions opened for ${c.name} (${c.distance})')" class="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-primary dark:text-dark-primary font-body text-label-lg">Directions</button>
    </div>
  `;
}

// -------------------- RESCUE REPORTS --------------------
function renderRescueReports() {
  const list = document.getElementById('rescue-feed-list');
  if (!list) return;
  list.innerHTML = RESCUE_REPORTS.map((r) => {
    const toneClasses =
      r.tone === 'error'
        ? 'bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container'
        : r.tone === 'success'
        ? 'bg-light-success-container dark:bg-dark-success-container text-light-on-success-container dark:text-dark-on-success-container'
        : 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container';
    return `
      <article class="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
        <div class="flex items-center justify-between gap-gutter-sm">
          <span class="font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums">${r.id} • ${r.title}</span>
          <span class="px-gutter-sm py-gutter-xs rounded-full ${toneClasses} font-body text-label-md">${r.badge}</span>
        </div>
        <p class="font-body text-body-md">${r.desc}</p>
      </article>
    `;
  }).join('');
}

function submitRescueReport(event) {
  event.preventDefault();
  const species = document.getElementById('rep-species').value.trim();
  const status = document.getElementById('rep-status').value;
  const location = document.getElementById('rep-location').value.trim();
  const desc = document.getElementById('rep-desc').value.trim();
  if (!species || !location || !desc) return;

  const newId = `#BC-${409 + RESCUE_REPORTS.length}`;
  RESCUE_REPORTS.unshift({
    id: newId,
    title: species,
    badge: `${status} • Routed to Verified NGO`,
    tone: status === 'Injured' || status === 'In danger' ? 'error' : 'secondary',
    desc: `${location} • ${desc}`,
  });

  renderRescueReports();
  event.target.reset();
  showToast(`Report ${newId} submitted and routed to nearest verified rescue unit.`);
}

// -------------------- COMMUNITY --------------------
function renderCommunityPosts() {
  const grid = document.getElementById('community-cards-grid');
  if (!grid) return;
  grid.innerHTML = COMMUNITY_POSTS.map((p) => {
    const labelColor =
      p.tone === 'success'
        ? 'text-light-success dark:text-dark-success'
        : p.tone === 'warning'
        ? 'text-light-warning dark:text-dark-warning'
        : 'text-light-secondary dark:text-dark-secondary';
    return `
      <article class="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md h-full">
        <div class="flex flex-col gap-gutter-sm">
          <span class="font-body text-label-md ${labelColor}">${p.category}</span>
          <h2 class="font-headline text-headline-sm">${p.title}</h2>
          <p class="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">${p.body}</p>
        </div>
        <button type="button" onclick="showToast('${p.action} opened.')" class="text-left font-body text-label-md text-light-primary dark:text-dark-primary hover:underline">${p.action}</button>
      </article>
    `;
  }).join('');
}

function openCommunityModal() {
  openModal(
    'Post Welfare Update',
    `
    <form onsubmit="submitCommunityPost(event)" class="flex flex-col gap-gutter-md">
      <div class="flex flex-col gap-gutter-xs">
        <label class="font-body text-label-md">Category</label>
        <select id="comm-cat" class="rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-gutter-sm py-gutter-xs">
          <option>Adoption Opportunity</option>
          <option>Volunteering Event</option>
          <option>Responsible Care &amp; Moderation</option>
        </select>
      </div>
      <div class="flex flex-col gap-gutter-xs">
        <label class="font-body text-label-md">Headline</label>
        <input id="comm-title" required type="text" placeholder="e.g., Weekend Foster Care Orientation" class="rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-gutter-sm py-gutter-xs" />
      </div>
      <div class="flex flex-col gap-gutter-xs">
        <label class="font-body text-label-md">Details</label>
        <textarea id="comm-body" required rows="3" placeholder="Location, timings, and verified contact..." class="rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-gutter-sm py-gutter-xs"></textarea>
      </div>
      <button type="submit" class="px-gutter-md py-gutter-sm rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-body text-label-lg">Publish Update</button>
    </form>
    `
  );
}

function submitCommunityPost(event) {
  event.preventDefault();
  const category = document.getElementById('comm-cat').value;
  const title = document.getElementById('comm-title').value.trim();
  const body = document.getElementById('comm-body').value.trim();
  if (!title || !body) return;

  COMMUNITY_POSTS.unshift({
    category,
    tone: category.includes('Adoption') ? 'success' : category.includes('Volunteering') ? 'secondary' : 'warning',
    title,
    body,
    action: 'View Update Details',
  });
  renderCommunityPosts();
  closeModal();
  showToast('Community welfare update published.');
}

// -------------------- AUTH --------------------
function toggleAuthMode(mode) {
  const nameRow = document.getElementById('register-name-row');
  const submitLabel = document.getElementById('auth-submit-label');
  const tabLogin = document.getElementById('tab-login');
  const tabReg = document.getElementById('tab-register');
  if (mode === 'register') {
    nameRow.classList.remove('hidden');
    nameRow.classList.add('flex');
    submitLabel.textContent = 'Create BioConnect Account';
    tabReg.classList.add('bg-light-surface-container-lowest', 'dark:bg-dark-surface-container-low', 'text-light-primary', 'dark:text-dark-primary');
    tabLogin.classList.remove('bg-light-surface-container-lowest', 'dark:bg-dark-surface-container-low', 'text-light-primary', 'dark:text-dark-primary');
  } else {
    nameRow.classList.add('hidden');
    nameRow.classList.remove('flex');
    submitLabel.textContent = 'Sign In Securely';
    tabLogin.classList.add('bg-light-surface-container-lowest', 'dark:bg-dark-surface-container-low', 'text-light-primary', 'dark:text-dark-primary');
    tabReg.classList.remove('bg-light-surface-container-lowest', 'dark:bg-dark-surface-container-low', 'text-light-primary', 'dark:text-dark-primary');
  }
}

function handleAuthSubmit(event) {
  event.preventDefault();
  const nameVal = document.getElementById('auth-name').value.trim();
  completeSignIn(nameVal || 'Ananya Rao');
}

function completeSignIn(name) {
  document.getElementById('user-display-name').textContent = name;
  navigateTo('dashboard');
  showToast(`Signed in as ${name}`);
}

// -------------------- MODAL & TOAST --------------------
function inspectAnimal(id) {
  const p = ANIMAL_PROFILES[id];
  if (!p) return;
  openModal(
    `${id} — ${p.species}`,
    `
    <div class="flex flex-col gap-gutter-sm font-body text-body-md">
      <p><strong>Status:</strong> ${p.status}</p>
      <p><strong>Location:</strong> ${p.location}</p>
      <p><strong>Acoustic Telemetry:</strong> <span class="font-mono text-light-primary dark:text-dark-primary">${p.frequency}</span></p>
      <p class="bg-light-surface-container-low dark:bg-dark-surface-container rounded p-gutter-sm">${p.notes}</p>
      <button type="button" onclick="closeModal(); navigateTo('biospeak')" class="mt-2 px-gutter-md py-gutter-sm rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-body text-label-lg">Open in BioSpeak AI</button>
    </div>
    `
  );
}

function openModal(title, html) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = html;
  document.getElementById('app-modal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('app-modal').classList.add('hidden');
}

let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById('app-toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 3200);
}

// -------------------- INIT --------------------
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  navigateTo('dashboard');
  drawSpectrumIdle(540);
  filterBioMap();
  renderRescueReports();
  renderCommunityPosts();
});
