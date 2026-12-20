import { useEffect, useState } from 'react';
import { Bot, Send, ShieldCheck, X } from 'lucide-react';
import { AI_TWIN_KB } from '../data/profileData';
import { missionAudio } from '../utils/ambientAudio';

interface AITwinWidgetProps {
  open: boolean;
  onClose: () => void;
}

interface ChatMsg {
  role: 'user' | 'assistant';
  text: string;
  evidence?: string;
}

function answerFromVerifiedKB(query: string): { text: string; evidence: string } {
  const q = query.toLowerCase();
  let best = AI_TWIN_KB[0];
  let bestScore = 0;

  for (const item of AI_TWIN_KB) {
    let score = 0;
    for (const kw of item.keywords) {
      if (q.includes(kw)) score += 2;
    }
    const words = q.split(/\s+/).filter((w) => w.length > 2);
    for (const w of words) {
      if (item.question.toLowerCase().includes(w) || item.answer.toLowerCase().includes(w)) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }

  if (bestScore === 0) {
    return {
      text: 'I only answer from Ahmed’s verified engineering dossiers (zero fabrication). Ask me about Mosadad AKS/Security, ActionAI Accounts-MS CI/CD, Terraform IaC/k8s-manifests, SOC 2/SC-300 security, n8n/Hermes AI automation, or certifications & contact details.',
      evidence: 'Grounded Guardrail // Verified Dossiers Only'
    };
  }

  return { text: best.answer, evidence: best.evidenceRef };
}

export function AITwinWidget({ open, onClose }: AITwinWidgetProps) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: 'assistant',
      text: 'Hi — I’m Ahmed’s grounded AI Twin. Every answer comes strictly from his verified Mosadad, ActionAI, GitHub, CV, and LinkedIn records. Choose a recruiter prompt below or type a question.',
      evidence: 'Zero-Hallucination Mode // Static-Safe'
    }
  ]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const ask = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    const reply = answerFromVerifiedKB(trimmed);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'assistant', text: reply.text, evidence: reply.evidence }
    ]);
    missionAudio.playCue('ai');
    setInput('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Ahmed Elmahdy Verified AI Twin"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-end justify-end bg-black/60 p-4 backdrop-blur-sm sm:items-center sm:p-6"
    >
      <div className="carbon-panel twin-modal-panel no-card-hover flex h-[82vh] w-full max-w-xl flex-col overflow-hidden">
        <div
          className="flex items-center justify-between border-b px-5 py-4"
          style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-hairline)' }}
        >
          <div className="flex items-center gap-3">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl border"
              style={{
                backgroundColor: 'var(--accent-soft)',
                borderColor: 'var(--accent-border)',
                color: 'var(--accent)'
              }}
            >
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>
                Ahmed’s AI Twin
              </div>
              <div className="flex items-center gap-1 text-[11px]" style={{ color: 'var(--forest)' }}>
                <ShieldCheck className="h-3 w-3" />
                <span>Verified engineering dossiers only</span>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close AI Twin"
            className="rounded-lg border p-1.5 transition"
            style={{ borderColor: 'var(--border-hairline)', color: 'var(--ink-muted)' }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 space-y-4 overflow-y-auto p-5" style={{ backgroundColor: 'var(--bg-surface)' }}>
          {messages.map((m, idx) => (
            <div key={idx} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div
                className="max-w-[90%] rounded-xl border px-4 py-3 text-sm leading-relaxed"
                style={
                  m.role === 'user'
                    ? {
                        backgroundColor: 'var(--accent-soft)',
                        borderColor: 'var(--accent-border)',
                        color: 'var(--ink-primary)'
                      }
                    : {
                        backgroundColor: 'var(--bg-subtle)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--ink-primary)'
                      }
                }
              >
                {m.text}
                {m.evidence && (
                  <div className="mt-2 border-t border-slate-800/80 pt-1.5 font-mono text-[10px] text-[#26d7c2]">
                    SOURCE: {m.evidence}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Suggested Prompts */}
        <div className="border-t border-slate-800 bg-[#070b12] px-4 py-3">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-slate-400">Quick Recruiter Prompts</div>
          <div className="flex flex-wrap gap-1.5">
            {AI_TWIN_KB.map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={() => ask(q.question)}
                className="border border-slate-700 bg-slate-900 px-2.5 py-1 text-left font-mono text-[11px] text-slate-300 transition hover:border-[#26d7c2] hover:text-[#26d7c2]"
              >
                {q.question}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="mt-3 flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Mosadad, ActionAI, Kubernetes, SOC 2, AWS..."
              className="flex-1 border border-slate-700 bg-[#05080d] px-3 py-2 font-mono text-xs text-white placeholder-slate-500 focus:border-[#26d7c2] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 bg-[#26d7c2] px-4 py-2 font-mono text-xs font-semibold text-[#05080d] transition hover:bg-[#5ce5d5]"
            >
              <Send className="h-3.5 w-3.5" />
              <span>ASK</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
