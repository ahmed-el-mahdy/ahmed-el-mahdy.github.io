import { useState } from 'react';
import { Download, ExternalLink, Mail, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/profileData';
import { missionAudio } from '../utils/ambientAudio';
import { VersionPill, ViewsCounterPill } from './PortfolioTelemetryPills';

export function ContactSection() {
  const [showCharacterSheet, setShowCharacterSheet] = useState(false);

  return (
    <section id="contact" className="relative z-10 border-t border-slate-800/80 bg-[#05080d]/20 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="carbon-panel grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#26d7c2]">
              MISSION COMPLETE // LET&apos;S BUILD RESILIENT PLATFORMS
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Need a Platform &amp; DevOps Engineer Who Ships Verified Outcomes?
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Strongest impact across <strong className="text-white">Azure &amp; AWS platform recovery</strong>,{' '}
              <strong className="text-white">Kubernetes / AKS autoscaling</strong>,{' '}
              <strong className="text-white">Terraform IaC drift elimination</strong>,{' '}
              <strong className="text-white">DevSecOps &amp; SOC 2 readiness</strong>, and{' '}
              <strong className="text-white">AI workflow automation</strong>.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 bg-[#26d7c2] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#05080d] transition hover:bg-[#5ce5d5]"
              >
                <Mail className="h-4 w-4" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-slate-700 bg-slate-900 px-4 py-3 font-mono text-xs uppercase tracking-wider text-slate-200 transition hover:border-[#26d7c2] hover:text-[#26d7c2]"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-slate-700 bg-slate-900 px-4 py-3 font-mono text-xs uppercase tracking-wider text-slate-200 transition hover:border-[#26d7c2] hover:text-[#26d7c2]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>CV PDF</span>
              </a>
              <a
                href={PROFILE.impactPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-slate-700 bg-slate-900 px-4 py-3 font-mono text-xs uppercase tracking-wider text-slate-200 transition hover:border-[#26d7c2] hover:text-[#26d7c2]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Impact Snapshot</span>
              </a>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-5">
            <div className="overflow-hidden border border-slate-800 bg-[#070b12]">
              <img
                src={showCharacterSheet ? PROFILE.characterSheetUrl : PROFILE.portraitUrl}
                alt={showCharacterSheet ? 'Ahmed Elmahdy Nano Banana Character Sheet' : 'Ahmed Elmahdy engineering at work'}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
              <span>{showCharacterSheet ? 'Nano Banana Character Sheet (Scroll-World Ref)' : 'Verified Real Portrait — Engineering Review'}</span>
              <button
                type="button"
                onClick={() => {
                  setShowCharacterSheet((v) => {
                    missionAudio.playTabSwitch(v ? 0 : 3);
                    return !v;
                  });
                }}
                className="inline-flex items-center gap-1 border border-slate-700 px-2 py-1 text-[#26d7c2] transition hover:border-[#26d7c2]"
              >
                <Sparkles className="h-3 w-3" />
                <span>{showCharacterSheet ? 'Show Real Photo' : 'View Character Sheet'}</span>
              </button>
            </div>
          </div>
        </div>

        <footer className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-800/80 pt-6 font-mono text-xs text-slate-500 md:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-2.5 md:justify-start">
            <span>© 2026 Ahmed Elmahdy · ELMAHDY // CLOUD</span>
            <VersionPill />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 md:justify-end">
            <ViewsCounterPill />
            <span>AWS SAA · Microsoft SC-300 · CKA-Ready · AZ-104-Ready</span>
          </div>
        </footer>
      </div>
    </section>
  );
}
