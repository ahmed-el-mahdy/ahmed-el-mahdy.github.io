// Natural Executive Tech-Studio & Tactile DevOps Sound Engine (Web Audio API)
// Background: mathematically seamless, click-free studio room-tone air presence
// (crossfaded loop buffer, zero water drops, zero melody, zero pops).
// Transitions & Interactions: studio-reverb glass/marimba harmonics + soft damped
// velvet pulses with smooth attack envelopes (zero 0ms digital clicks).

export type TechSoundCue =
  | 'init'
  | 'terraform'
  | 'k8s'
  | 'cicd'
  | 'security'
  | 'ai'
  | 'live'
  | 'section'
  | 'click'
  | 'toggle';

const SECTION_NOTES = [329.63, 369.99, 440.0, 493.88, 554.37, 587.33, 659.25];

class StudioTechSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private dryBus: GainNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private breezeSource: AudioBufferSourceNode | null = null;
  private breezeLfo: OscillatorNode | null = null;
  private isEnabled = false;
  private activeTimeouts: number[] = [];
  private lastSectionTime = 0;
  private sectionStep = 0;

  private createImpulseResponse(ctx: AudioContext, durationSec = 2.4, decay = 3.0): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * durationSec);
    const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const fadeIn = Math.min(1, i / (ctx.sampleRate * 0.008));
        const env = Math.pow(1 - i / length, decay) * fadeIn;
        data[i] = (Math.random() * 2 - 1) * env * 0.4;
      }
    }
    return impulse;
  }

  private ensureContext(): AudioContext | null {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.connect(ctx.destination);

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-18, ctx.currentTime);
    compressor.knee.setValueAtTime(24, ctx.currentTime);
    compressor.ratio.setValueAtTime(4, ctx.currentTime);
    compressor.connect(master);

    const dry = ctx.createGain();
    dry.gain.setValueAtTime(0.78, ctx.currentTime);
    dry.connect(compressor);

    const reverb = ctx.createConvolver();
    reverb.buffer = this.createImpulseResponse(ctx, 2.4, 3.0);

    const reverbFilter = ctx.createBiquadFilter();
    reverbFilter.type = 'lowpass';
    reverbFilter.frequency.setValueAtTime(2000, ctx.currentTime);

    const wet = ctx.createGain();
    wet.gain.setValueAtTime(0.42, ctx.currentTime);

    reverb.connect(reverbFilter);
    reverbFilter.connect(wet);
    wet.connect(compressor);

    this.ctx = ctx;
    this.masterGain = master;
    this.dryBus = dry;
    this.reverbNode = reverb;
    return ctx;
  }

  private schedule(fn: () => void, ms: number) {
    const id = window.setTimeout(() => {
      if (this.isEnabled) fn();
    }, ms);
    this.activeTimeouts.push(id);
  }

  private clearAllTimers() {
    this.activeTimeouts.forEach((id) => window.clearTimeout(id));
    this.activeTimeouts = [];
  }

  // Seamless crossfaded executive studio air presence (zero loop seam pop, zero melody, zero water drops)
  private startNaturalAmbience(ctx: AudioContext) {
    if (!this.reverbNode) return;
    const now = ctx.currentTime;

    const loopSec = 6;
    const xfadeSamples = Math.floor(ctx.sampleRate * 0.45);
    const length = ctx.sampleRate * loopSec;
    const rawLen = length + xfadeSamples;
    const buffer = ctx.createBuffer(2, length, ctx.sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const raw = new Float32Array(rawLen);
      let last = 0;
      for (let i = 0; i < rawLen; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.016 * white) / 1.016;
        raw[i] = last * 0.85;
      }
      const out = buffer.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        if (i < xfadeSamples) {
          const t = i / xfadeSamples;
          const fadeIn = Math.sin(t * Math.PI * 0.5);
          const fadeOut = Math.cos(t * Math.PI * 0.5);
          out[i] = raw[i] * fadeIn + raw[length + i] * fadeOut;
        } else {
          out[i] = raw[i];
        }
      }
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(115, now);

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(250, now);
    lp.Q.setValueAtTime(0.5, now);

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.075, now);
    lfoGain.gain.setValueAtTime(40, now);
    lfo.connect(lfoGain);
    lfoGain.connect(lp.frequency);

    const ambGain = ctx.createGain();
    ambGain.gain.setValueAtTime(0.0001, now);
    ambGain.gain.exponentialRampToValueAtTime(0.025, now + 2.4);

    src.connect(hp);
    hp.connect(lp);
    lp.connect(ambGain);
    ambGain.connect(this.reverbNode);

    src.start(now);
    lfo.start(now);

    this.breezeSource = src;
    this.breezeLfo = lfo;
  }

  start() {
    if (this.isEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    this.isEnabled = true;
    const now = ctx.currentTime;

    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(0.0001, now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.95, now + 2.0);

    this.startNaturalAmbience(ctx);
    this.schedule(() => this.playCue('init'), 340);
  }

  stop() {
    if (!this.isEnabled) return;
    this.isEnabled = false;
    this.clearAllTimers();

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      try {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      } catch {
        // ignore ramp edge cases
      }
      const oldSrc = this.breezeSource;
      const oldLfo = this.breezeLfo;
      const oldCtx = this.ctx;
      window.setTimeout(() => {
        try {
          oldSrc?.stop();
          oldLfo?.stop();
        } catch {
          // ignore
        }
        oldCtx.close().catch(() => {});
      }, 520);
    }

    this.breezeSource = null;
    this.breezeLfo = null;
    this.reverbNode = null;
    this.dryBus = null;
    this.masterGain = null;
    this.ctx = null;
  }

  // Ultra-soft damped wooden/felt tactile pulse (4ms smooth attack — zero harsh digital click)
  private playSoftPulse(offsetSec: number, pitchHz = 220, volume = 0.035) {
    if (!this.ctx || !this.dryBus || !this.reverbNode) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + offsetSec;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitchHz, t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(70, pitchHz * 0.48), t + 0.048);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(volume, t + 0.005);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);

    osc.connect(env);
    env.connect(this.dryBus);
    env.connect(this.reverbNode);
    osc.start(t);
    osc.stop(t + 0.065);
  }

  // Warm studio glass/marimba bell routed through stereo reverb
  private playStudioBell(
    freq: number,
    offsetSec: number,
    durationSec: number,
    volume = 0.052,
    slideTo?: number
  ) {
    if (!this.ctx || !this.dryBus || !this.reverbNode) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + offsetSec;

    const fund = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    fund.type = 'sine';
    overtone.type = 'sine';

    fund.frequency.setValueAtTime(freq, t);
    overtone.frequency.setValueAtTime(freq * 2.0, t);
    if (slideTo) {
      fund.frequency.exponentialRampToValueAtTime(slideTo, t + durationSec * 0.65);
      overtone.frequency.exponentialRampToValueAtTime(slideTo * 2.0, t + durationSec * 0.65);
    }

    const overGain = ctx.createGain();
    overGain.gain.setValueAtTime(0.14, t);
    overGain.gain.exponentialRampToValueAtTime(0.001, t + durationSec * 0.45);

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(2800, t);
    lp.frequency.exponentialRampToValueAtTime(1050, t + durationSec);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(volume, t + 0.014);
    env.gain.exponentialRampToValueAtTime(0.0001, t + durationSec);

    fund.connect(lp);
    overtone.connect(overGain);
    overGain.connect(lp);
    lp.connect(env);
    env.connect(this.dryBus);
    env.connect(this.reverbNode);

    fund.start(t);
    overtone.start(t);
    fund.stop(t + durationSec + 0.04);
    overtone.stop(t + durationSec + 0.04);
  }

  // Velvety air-glide with smooth fade-in/out envelope (zero pop at attack)
  private playSilkyGlide(offsetSec: number, startHz = 360, endHz = 1650, duration = 0.24, volume = 0.036) {
    if (!this.ctx || !this.reverbNode) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + offsetSec;

    const len = Math.floor(ctx.sampleRate * duration);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const env = Math.sin((i / len) * Math.PI);
      ch[i] = (Math.random() * 2 - 1) * env * 0.24;
    }

    const src = ctx.createBufferSource();
    src.buffer = buf;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(startHz, t);
    bp.frequency.exponentialRampToValueAtTime(endHz, t + duration);
    bp.Q.setValueAtTime(2.6, t);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(volume, t + Math.min(0.035, duration * 0.2));
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);

    src.connect(bp);
    bp.connect(g);
    g.connect(this.reverbNode);
    src.start(t);
  }

  playCue(cue: TechSoundCue) {
    if (!this.isEnabled || !this.ctx || !this.masterGain) return;

    switch (cue) {
      case 'init':
        this.playSoftPulse(0.0, 210, 0.032);
        this.playSoftPulse(0.09, 250, 0.03);
        this.playSilkyGlide(0.14, 400, 1850, 0.24, 0.038);
        this.playStudioBell(440.0, 0.22, 0.46, 0.05);
        this.playStudioBell(554.37, 0.32, 0.65, 0.05);
        break;

      case 'terraform':
        this.playStudioBell(369.99, 0.0, 0.32, 0.052);
        this.playStudioBell(440.0, 0.1, 0.36, 0.052);
        this.playStudioBell(587.33, 0.2, 0.58, 0.058);
        break;

      case 'k8s':
        this.playSilkyGlide(0.0, 320, 1400, 0.22, 0.035);
        this.playStudioBell(329.63, 0.05, 0.35, 0.048, 440.0);
        this.playStudioBell(493.88, 0.16, 0.55, 0.054);
        break;

      case 'cicd':
        this.playSilkyGlide(0.0, 380, 1650, 0.2, 0.032);
        this.playStudioBell(587.33, 0.08, 0.34, 0.05);
        this.playStudioBell(880.0, 0.18, 0.56, 0.046);
        break;

      case 'security':
        this.playSoftPulse(0.0, 175, 0.04);
        this.playSilkyGlide(0.04, 300, 1350, 0.2, 0.03);
        this.playStudioBell(440.0, 0.09, 0.36, 0.05);
        this.playStudioBell(659.25, 0.18, 0.6, 0.054);
        break;

      case 'ai':
        this.playStudioBell(554.37, 0.0, 0.32, 0.046);
        this.playStudioBell(739.99, 0.09, 0.42, 0.046);
        this.playStudioBell(1108.73, 0.18, 0.68, 0.032);
        break;

      case 'live':
        this.playStudioBell(440.0, 0.0, 0.75, 0.048);
        this.playStudioBell(554.37, 0.07, 0.8, 0.046);
        this.playStudioBell(659.25, 0.14, 0.88, 0.046);
        this.playStudioBell(880.0, 0.22, 1.0, 0.038);
        break;

      case 'section': {
        const nowMs = Date.now();
        if (nowMs - this.lastSectionTime < 1500) return;
        this.lastSectionTime = nowMs;
        const note = SECTION_NOTES[this.sectionStep % SECTION_NOTES.length];
        this.sectionStep += 1;
        this.playSilkyGlide(0.0, 280, 1050, 0.24, 0.02);
        this.playStudioBell(note, 0.05, 0.38, 0.02);
        break;
      }

      case 'toggle':
        this.playSilkyGlide(0.0, 340, 1300, 0.16, 0.026);
        this.playStudioBell(659.25, 0.03, 0.26, 0.036);
        break;

      case 'click':
      default:
        this.playSoftPulse(0.0, 240, 0.028);
        this.playStudioBell(587.33, 0.02, 0.2, 0.024);
        break;
    }
  }

  // Unique, click-free ascending studio signatures for all 10 DevSecOps pipeline stages (0..9)
  playPipelineStage(stageIndex: number) {
    if (!this.isEnabled || !this.ctx || !this.masterGain) return;

    switch (stageIndex) {
      case 0: // Job 01: Setup Matrix (soft pulse + open E4->B4)
        this.playSoftPulse(0.0, 200, 0.03);
        this.playSilkyGlide(0.02, 260, 980, 0.18, 0.025);
        this.playStudioBell(329.63, 0.05, 0.34, 0.044);
        this.playStudioBell(493.88, 0.15, 0.48, 0.042);
        break;

      case 1: // Job 02: Key Vault Secrets (deep vault pulse + encrypted seal)
        this.playSoftPulse(0.0, 165, 0.038);
        this.playStudioBell(440.0, 0.05, 0.34, 0.046);
        this.playStudioBell(659.25, 0.14, 0.54, 0.046);
        break;

      case 2: // Job 03: Unit Tests (ascending crystalline test-pass triad)
        this.playStudioBell(493.88, 0.0, 0.22, 0.038);
        this.playStudioBell(554.37, 0.075, 0.28, 0.044);
        this.playStudioBell(739.99, 0.155, 0.46, 0.044);
        break;

      case 3: // Job 04: SonarQube Quality Gate (velvet scan sweep + fifth)
        this.playSilkyGlide(0.0, 380, 1550, 0.22, 0.03);
        this.playStudioBell(587.33, 0.08, 0.34, 0.045);
        this.playStudioBell(880.0, 0.18, 0.5, 0.04);
        break;

      case 4: // Job 05: Docker -> ACR Build & Push (warm build pulse + registry triad)
        this.playSoftPulse(0.0, 195, 0.034);
        this.playStudioBell(493.88, 0.05, 0.3, 0.044);
        this.playStudioBell(659.25, 0.13, 0.36, 0.044);
        this.playStudioBell(830.61, 0.22, 0.52, 0.042);
        break;

      case 5: // Job 06: Trivy Security CVE Scan (deep shield resonance + harmonic seal)
        this.playSoftPulse(0.0, 150, 0.042);
        this.playSilkyGlide(0.04, 300, 1300, 0.2, 0.028);
        this.playStudioBell(369.99, 0.08, 0.36, 0.046);
        this.playStudioBell(554.37, 0.17, 0.42, 0.044);
        this.playStudioBell(739.99, 0.26, 0.56, 0.04);
        break;

      case 6: // Job 07: Helm Values & GitOps Commit (upward velvet glide + open fifth)
        this.playSilkyGlide(0.0, 420, 1850, 0.24, 0.032);
        this.playStudioBell(659.25, 0.07, 0.34, 0.042);
        this.playStudioBell(987.77, 0.17, 0.52, 0.034);
        break;

      case 7: // Job 08: Argo CD K8s Rollout (cluster sync pitch-glide + pod-ready chord)
        this.playSilkyGlide(0.0, 320, 1400, 0.24, 0.032);
        this.playStudioBell(415.3, 0.06, 0.34, 0.044, 554.37);
        this.playStudioBell(659.25, 0.18, 0.54, 0.044);
        break;

      case 8: // Job 09: APIM & Swagger Export (bright endpoint shimmer triad)
        this.playSilkyGlide(0.0, 500, 2100, 0.2, 0.028);
        this.playStudioBell(739.99, 0.04, 0.3, 0.042);
        this.playStudioBell(880.0, 0.12, 0.36, 0.04);
        this.playStudioBell(1108.73, 0.21, 0.52, 0.03);
        break;

      case 9: // Job 10: Live 200 OK Verification (warm production-live resolution)
      default:
        this.playStudioBell(440.0, 0.0, 0.68, 0.046);
        this.playStudioBell(554.37, 0.07, 0.72, 0.044);
        this.playStudioBell(659.25, 0.14, 0.78, 0.044);
        this.playStudioBell(987.77, 0.22, 0.9, 0.036);
        break;
    }
  }

  // Smooth, click-free studio SFX for Agile Jira Epics & Stories
  playAgileCue(epicIndex: number, storyIndex?: number) {
    if (!this.isEnabled || !this.ctx || !this.masterGain) return;

    if (storyIndex === undefined) {
      if (epicIndex === 0) {
        this.playSilkyGlide(0.0, 280, 1250, 0.22, 0.03);
        this.playStudioBell(369.99, 0.04, 0.36, 0.045);
        this.playStudioBell(554.37, 0.14, 0.54, 0.043);
      } else {
        this.playSilkyGlide(0.0, 340, 1550, 0.22, 0.03);
        this.playStudioBell(440.0, 0.04, 0.36, 0.045);
        this.playStudioBell(659.25, 0.14, 0.56, 0.043);
      }
      return;
    }

    const epic0Notes: [number, number, number][] = [
      [329.63, 493.88, 950],
      [440.0, 587.33, 1250],
      [554.37, 830.61, 1550]
    ];
    const epic1Notes: [number, number, number][] = [
      [369.99, 554.37, 1050],
      [493.88, 739.99, 1350],
      [659.25, 987.77, 1700]
    ];
    const bank = epicIndex === 0 ? epic0Notes : epic1Notes;
    const [low, high, sweepEnd] = bank[storyIndex % bank.length];
    this.playSilkyGlide(0.0, 300 + storyIndex * 90, sweepEnd, 0.18, 0.025);
    this.playStudioBell(low, 0.03, 0.32, 0.04);
    this.playStudioBell(high, 0.12, 0.48, 0.036);
  }

  // Smooth, click-free progressive studio tones for Mosadad's 6 Architecture Topology Nodes (0..5)
  playTopologyNode(nodeIndex: number) {
    if (!this.isEnabled || !this.ctx || !this.masterGain) return;
    const notes: [number, number][] = [
      [293.66, 440.0],
      [329.63, 493.88],
      [369.99, 554.37],
      [440.0, 659.25],
      [493.88, 739.99],
      [554.37, 880.0]
    ];
    const [low, high] = notes[nodeIndex % notes.length];
    this.playSilkyGlide(0.0, 260 + nodeIndex * 60, 1050 + nodeIndex * 140, 0.17, 0.024);
    this.playStudioBell(low, 0.03, 0.3, 0.04);
    this.playStudioBell(high, 0.11, 0.46, 0.036);
  }

  // Smooth tab switch chime for Case Study views & Character Sheet toggle
  playTabSwitch(tabIndex: number) {
    if (!this.isEnabled || !this.ctx || !this.masterGain) return;
    const tones: [number, number][] = [
      [369.99, 554.37],
      [440.0, 659.25],
      [493.88, 739.99],
      [554.37, 830.61]
    ];
    const [a, b] = tones[tabIndex % tones.length];
    this.playSilkyGlide(0.0, 320 + tabIndex * 80, 1300 + tabIndex * 150, 0.17, 0.024);
    this.playStudioBell(a, 0.02, 0.28, 0.038);
    this.playStudioBell(b, 0.1, 0.42, 0.034);
  }

  // Distinct click-free studio SFX for GitHub Repository Filter Tabs (0: All, 1: Platform, 2: AI, 3: AWS)
  playRepoFilter(tabIndex: number) {
    if (!this.isEnabled || !this.ctx || !this.masterGain) return;

    switch (tabIndex) {
      case 0:
        this.playSilkyGlide(0.0, 280, 1300, 0.22, 0.028);
        this.playStudioBell(329.63, 0.03, 0.34, 0.04);
        this.playStudioBell(440.0, 0.1, 0.4, 0.04);
        this.playStudioBell(659.25, 0.18, 0.52, 0.036);
        break;
      case 1:
        this.playSilkyGlide(0.0, 360, 1600, 0.2, 0.03);
        this.playStudioBell(369.99, 0.03, 0.34, 0.042);
        this.playStudioBell(554.37, 0.12, 0.48, 0.04);
        break;
      case 2:
        this.playSilkyGlide(0.0, 480, 2100, 0.22, 0.028);
        this.playStudioBell(554.37, 0.03, 0.3, 0.038);
        this.playStudioBell(830.61, 0.11, 0.38, 0.036);
        this.playStudioBell(1108.73, 0.19, 0.52, 0.028);
        break;
      case 3:
      default:
        this.playSilkyGlide(0.0, 300, 1450, 0.2, 0.03);
        this.playStudioBell(293.66, 0.03, 0.32, 0.042);
        this.playStudioBell(440.0, 0.11, 0.38, 0.04);
        this.playStudioBell(587.33, 0.2, 0.52, 0.036);
        break;
    }
  }

  // Tactile upward launch shimmer when clicking a GitHub Repository card
  playRepoLaunch(repoIndex: number) {
    if (!this.isEnabled || !this.ctx || !this.masterGain) return;
    const baseNotes = [369.99, 415.3, 440.0, 493.88, 554.37, 587.33, 659.25];
    const root = baseNotes[repoIndex % baseNotes.length];
    this.playSilkyGlide(0.0, 420, 2200, 0.24, 0.034);
    this.playStudioBell(root, 0.02, 0.28, 0.042, root * 1.25);
    this.playStudioBell(root * 1.5, 0.11, 0.48, 0.038);
  }

  // Smooth directional carousel swipe SFX when browsing Platform Trial Landing Pages left/right
  playCarouselStep(slideIndex: number, direction: 'prev' | 'next' = 'next') {
    if (!this.isEnabled || !this.ctx || !this.masterGain) return;
    const scale = [329.63, 369.99, 440.0, 493.88, 554.37];
    const freq = scale[slideIndex % scale.length];
    if (direction === 'next') {
      this.playSilkyGlide(0.0, 320, 1550, 0.2, 0.028);
      this.playStudioBell(freq, 0.03, 0.32, 0.038);
      this.playStudioBell(freq * 1.25, 0.11, 0.44, 0.034);
    } else {
      this.playSilkyGlide(0.0, 1450, 360, 0.2, 0.028);
      this.playStudioBell(freq * 1.25, 0.03, 0.28, 0.036);
      this.playStudioBell(freq, 0.11, 0.42, 0.034);
    }
  }
}

export const missionAudio = new StudioTechSoundEngine();
